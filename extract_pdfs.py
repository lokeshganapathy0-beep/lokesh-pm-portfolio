#!/usr/bin/env python3
"""
PDF extraction script for case study analysis.
Extracts text and metadata from all case study PDFs with:
- Page-by-page comparison (pdfplumber vs PyMuPDF for each page)
- Best text per page + preserve pdfplumber tables
- Complete audit trail for verification
- Explicit OCR flagging for scanned/image pages
- Structured output: separate .txt files and JSON analysis per case
"""

import sys
import os
import json
from pathlib import Path

# PDF paths
pdf_paths = {
    'Susa': r'c:\Users\lokes\OneDrive\Desktop\My PM portfolio\public\images\case-studies\Susa.pdf',
    'FoodDelivery': r'c:\Users\lokes\OneDrive\Desktop\My PM portfolio\public\images\case-studies\FoodDelivery.pdf',
    'WomenSafety': r'c:\Users\lokes\OneDrive\Desktop\My PM portfolio\public\images\case-studies\WomenSafety.pdf',
    'Onboarding': r'c:\Users\lokes\OneDrive\Desktop\My PM portfolio\public\images\case-studies\Onboarding.pdf',
}

# Output settings
OUTPUT_DIR = r'c:\Users\lokes\OneDrive\Desktop\My PM portfolio\extracted-content'
OCR_TEXT_THRESHOLD = 50  # Pages with < 50 chars flagged as requiring OCR

def try_pdfplumber():
    try:
        import pdfplumber
        print("✓ pdfplumber available")
        return pdfplumber
    except ImportError:
        print("✗ pdfplumber not available")
        return None

def try_fitz():
    try:
        import fitz
        print("✓ PyMuPDF (fitz) available")
        return fitz
    except ImportError:
        print("✗ PyMuPDF (fitz) not available")
        return None

def extract_with_pdfplumber(pdf_path):
    """Extract using pdfplumber with table support."""
    import pdfplumber
    
    result = {}
    try:
        with pdfplumber.open(pdf_path) as pdf:
            result['total_pages'] = len(pdf.pages)
            result['pages'] = {}
            
            for page_num, page in enumerate(pdf.pages, 1):
                text = page.extract_text() or ""
                tables = page.extract_tables() or []
                
                result['pages'][page_num] = {
                    'text': text,
                    'text_length': len(text),
                    'tables': tables,
                    'table_count': len(tables),
                    'extraction_method': 'pdfplumber'
                }
        return result
    except Exception as e:
        print(f"  Error with pdfplumber: {e}")
        return None

def extract_with_fitz(pdf_path):
    """Extract using PyMuPDF (fitz)."""
    import fitz
    
    result = {}
    try:
        pdf_doc = fitz.open(pdf_path)
        result['total_pages'] = len(pdf_doc)
        result['pages'] = {}
        result['metadata'] = pdf_doc.metadata
        
        for page_num in range(len(pdf_doc)):
            page = pdf_doc[page_num]
            text = page.get_text() or ""
            
            result['pages'][page_num + 1] = {
                'text': text,
                'text_length': len(text),
                'tables': [],  # Basic fitz doesn't extract tables
                'table_count': 0,
                'extraction_method': 'fitz'
            }
        
        pdf_doc.close()
        return result
    except Exception as e:
        print(f"  Error with PyMuPDF: {e}")
        return None

def compare_pages_individually(pdfplumber_result, fitz_result):
    """
    Compare extraction results page-by-page.
    
    For each page that exists in EITHER extractor:
    1. Get text from both extractors (default to empty string if missing)
    2. Choose best text (larger character count)
    3. Preserve pdfplumber's tables (always used if available)
    4. Store complete audit trail for verification
    5. Return combined result with no pages omitted
    
    Handles:
    - Page count mismatches (one extractor gets fewer pages)
    - Missing pages (page exists in one but not the other)
    - Empty extractions (no text found on a page)
    - Tables only from pdfplumber (fitz doesn't support table extraction)
    
    Returns:
    - combined_result: merged extraction with best text + pdfplumber tables per page
    - Pages are never silently omitted
    """
    if not pdfplumber_result:
        # If no pdfplumber, return fitz as-is (but mark source)
        if fitz_result:
            for page_data in fitz_result['pages'].values():
                page_data['selected_text_source'] = 'fitz'
                page_data['pdfplumber_text_length'] = 0
                page_data['fitz_text_length'] = page_data['text_length']
            return fitz_result
        return None
    
    if not fitz_result:
        # If no fitz, return pdfplumber as-is (but mark source)
        if pdfplumber_result:
            for page_data in pdfplumber_result['pages'].values():
                page_data['selected_text_source'] = 'pdfplumber'
                page_data['pdfplumber_text_length'] = page_data['text_length']
                page_data['fitz_text_length'] = 0
            return pdfplumber_result
        return None
    
    # Both results exist - combine them page by page
    combined_result = {
        'total_pages': max(
            pdfplumber_result['total_pages'],
            fitz_result['total_pages']
        ),
        'pages': {},
        'metadata': fitz_result.get('metadata')
    }
    
    total_pages = combined_result['total_pages']
    pages_using_pdfplumber_text = 0
    pages_using_fitz_text = 0
    pages_with_no_text = 0
    
    print(f"  → Comparing extractions page-by-page ({total_pages} pages total)...")
    
    # Iterate through ALL pages (handle mismatches)
    for page_num in range(1, total_pages + 1):
        pdfplumber_page = pdfplumber_result['pages'].get(page_num, {})
        fitz_page = fitz_result['pages'].get(page_num, {})
        
        # Get text from both (default to empty string if page missing)
        pdfplumber_text = pdfplumber_page.get('text', '')
        fitz_text = fitz_page.get('text', '')
        pdfplumber_text_len = len(pdfplumber_text)
        fitz_text_len = len(fitz_text)
        
        # Choose best text extraction (longer is better)
        if fitz_text_len > pdfplumber_text_len:
            best_text = fitz_text
            best_text_source = 'fitz'
            pages_using_fitz_text += 1
        else:
            # pdfplumber wins tie or if fitz is empty
            best_text = pdfplumber_text
            best_text_source = 'pdfplumber'
            pages_using_pdfplumber_text += 1
        
        # Track if both are empty
        if pdfplumber_text_len == 0 and fitz_text_len == 0:
            pages_with_no_text += 1
        
        # Always use pdfplumber tables (fitz doesn't extract them)
        tables = pdfplumber_page.get('tables', [])
        table_count = len(tables)
        
        # Store combined result with complete audit trail
        combined_result['pages'][page_num] = {
            'text': best_text,
            'text_length': len(best_text),
            'selected_text_source': best_text_source,
            'tables': tables,
            'table_count': table_count,
            'extraction_method': 'combined_comparison',
            'pdfplumber_text_length': pdfplumber_text_len,
            'fitz_text_length': fitz_text_len,
        }
    
    print(f"    - Pages with best text from pdfplumber: {pages_using_pdfplumber_text}")
    print(f"    - Pages with best text from PyMuPDF: {pages_using_fitz_text}")
    if pages_with_no_text > 0:
        print(f"    - Pages with no text extracted: {pages_with_no_text}")
    
    return combined_result

def flag_ocr_pages(extraction_result):
    """
    Flag pages that require OCR (insufficient text extraction).
    
    Uses the final combined text_length (after page-by-page comparison),
    not biased toward pdfplumber or fitz.
    
    A page requires OCR if:
    - Final extracted text < OCR_TEXT_THRESHOLD (50 chars)
    
    Does not assume pages are scanned without evidence.
    Sets is_scanned_or_image to 'undetermined' unless confirmed.
    """
    if not extraction_result or not extraction_result.get('pages'):
        return
    
    for page_num, page_data in extraction_result['pages'].items():
        final_text_length = page_data.get('text_length', 0)
        
        if final_text_length < OCR_TEXT_THRESHOLD:
            page_data['requires_ocr'] = True
            page_data['extraction_status'] = 'insufficient_extracted_text'
            # Do not assume scanned without evidence
            page_data['is_scanned_or_image'] = 'undetermined'
        else:
            page_data['requires_ocr'] = False
            page_data['extraction_status'] = 'SUCCESS'
            page_data['is_scanned_or_image'] = 'undetermined'

def save_full_text(case_name, extraction_result, output_dir):
    """
    Save full extracted text to .txt file.
    
    For each page, displays:
    - Page number and extraction status
    - Text source (pdfplumber or fitz)
    - Character counts from both methods
    - Final extracted text
    - Actual table contents from pdfplumber
    
    Ensures no pages are silently omitted.
    """
    output_file = os.path.join(output_dir, case_name, f'{case_name}_full_text.txt')
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    
    if not extraction_result or not extraction_result.get('pages'):
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(f"ERROR: No extraction result for {case_name}\n")
        return output_file
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(f"{'=' * 70}\n")
        f.write(f"CASE STUDY: {case_name}\n")
        f.write(f"{'=' * 70}\n")
        f.write(f"Total Pages: {extraction_result['total_pages']}\n")
        f.write(f"Extraction Method: page-by-page comparison (pdfplumber vs PyMuPDF)\n")
        f.write(f"{'=' * 70}\n\n")
        
        # Iterate through all pages in order
        total_pages = extraction_result['total_pages']
        for page_num in range(1, total_pages + 1):
            page_data = extraction_result['pages'].get(page_num)
            
            if not page_data:
                # Page missing - should not happen but handle safely
                f.write(f"\n{'─' * 70}\n")
                f.write(f"PAGE {page_num} [MISSING]\n")
                f.write(f"ERROR: Page data missing from extraction result\n")
                f.write(f"{'─' * 70}\n\n")
                continue
            
            status = page_data.get('extraction_status', 'UNKNOWN')
            selected_source = page_data.get('selected_text_source', 'unknown')
            pdfplumber_len = page_data.get('pdfplumber_text_length', 0)
            fitz_len = page_data.get('fitz_text_length', 0)
            final_text_len = page_data.get('text_length', 0)
            table_count = page_data.get('table_count', 0)
            requires_ocr = page_data.get('requires_ocr', False)
            
            f.write(f"\n{'─' * 70}\n")
            f.write(f"PAGE {page_num} [{status}]\n")
            f.write(f"{'─' * 70}\n")
            
            # Audit trail: show which method was chosen and why
            f.write(f"Selected text source: {selected_source}\n")
            f.write(f"  - pdfplumber extracted: {pdfplumber_len} characters\n")
            f.write(f"  - PyMuPDF extracted: {fitz_len} characters\n")
            f.write(f"  - Final text length: {final_text_len} characters\n")
            
            if requires_ocr:
                f.write(f"⚠️  REQUIRES OCR - insufficient text extracted (< {OCR_TEXT_THRESHOLD} chars)\n")
            
            if table_count > 0:
                f.write(f"Tables found: {table_count} (from pdfplumber)\n")
            
            f.write(f"{'─' * 70}\n\n")
            
            # Write the actual extracted text
            text_content = page_data.get('text', '')
            if text_content:
                f.write(text_content)
            else:
                f.write("[No text content extracted]")
            
            f.write("\n")
            
            # Include actual table contents if present
            tables = page_data.get('tables', [])
            if tables:
                f.write(f"\n{'─' * 70}\n")
                f.write(f"TABLES ON PAGE {page_num}\n")
                f.write(f"{'─' * 70}\n\n")
                
                for table_idx, table in enumerate(tables, 1):
                    f.write(f"TABLE {table_idx}:\n")
                    # Write table as tab-separated for readability
                    for row in table:
                        f.write("\t".join(str(cell or "") for cell in row) + "\n")
                    f.write("\n")
    
    return output_file

def save_tables(case_name, extraction_result, output_dir):
    """Save extracted tables to separate .txt file."""
    output_file = os.path.join(output_dir, case_name, f'{case_name}_tables.txt')
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(f"{'=' * 70}\n")
        f.write(f"CASE STUDY: {case_name} - EXTRACTED TABLES\n")
        f.write(f"{'=' * 70}\n")
        f.write(f"Source: pdfplumber (preserves table structure)\n")
        f.write(f"{'=' * 70}\n\n")
        
        tables_found = False
        total_pages = extraction_result['total_pages']
        for page_num in range(1, total_pages + 1):
            page_data = extraction_result['pages'].get(page_num)
            if not page_data:
                continue
            
            tables = page_data.get('tables', [])
            
            if tables:
                tables_found = True
                f.write(f"\n{'─' * 70}\n")
                f.write(f"PAGE {page_num} - {len(tables)} TABLE(S)\n")
                f.write(f"{'─' * 70}\n\n")
                
                for table_idx, table in enumerate(tables, 1):
                    f.write(f"TABLE {table_idx}:\n")
                    # Write table as tab-separated for readability
                    for row in table:
                        f.write("\t".join(str(cell or "") for cell in row) + "\n")
                    f.write("\n")
        
        if not tables_found:
            f.write("No tables extracted from this document.\n")
    
    return output_file

def save_analysis_json(case_name, extraction_result, output_dir):
    """
    Save structured analysis as JSON.
    
    Preserves per-page audit trail:
    - pdfplumber_text_length
    - fitz_text_length
    - selected_text_source
    - final text_length
    - table_count
    - extraction_status
    - requires_ocr
    - is_scanned_or_image (undetermined unless confirmed)
    
    Includes summary statistics and identifies OCR-required pages.
    """
    output_file = os.path.join(output_dir, case_name, f'{case_name}_analysis.json')
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    
    if not extraction_result or not extraction_result.get('pages'):
        analysis = {
            'case_name': case_name,
            'total_pages': 0,
            'error': 'No extraction result',
            'pages': {},
            'summary': {}
        }
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(analysis, f, indent=2, default=str)
        return output_file
    
    # Prepare JSON-serializable version
    analysis = {
        'case_name': case_name,
        'total_pages': extraction_result['total_pages'],
        'extraction_method': extraction_result['pages'][1]['extraction_method'] 
                             if 1 in extraction_result['pages'] else 'unknown',
        'metadata': extraction_result.get('metadata'),
        'pages': {}
    }
    
    ocr_pages = []
    total_text_length = 0
    total_tables = 0
    pages_by_source = {'pdfplumber': 0, 'fitz': 0}
    
    # Build per-page analysis
    total_pages = extraction_result['total_pages']
    for page_num in range(1, total_pages + 1):
        page_data = extraction_result['pages'].get(page_num)
        
        if not page_data:
            # Page missing - flag in output
            analysis['pages'][page_num] = {
                'error': 'Page data missing',
                'text_length': 0,
                'table_count': 0,
                'extraction_status': 'ERROR'
            }
            continue
        
        pdfplumber_len = page_data.get('pdfplumber_text_length', 0)
        fitz_len = page_data.get('fitz_text_length', 0)
        selected_source = page_data.get('selected_text_source', 'unknown')
        final_text_len = page_data.get('text_length', 0)
        table_count = page_data.get('table_count', 0)
        status = page_data.get('extraction_status', 'UNKNOWN')
        requires_ocr = page_data.get('requires_ocr', False)
        is_scanned = page_data.get('is_scanned_or_image', 'undetermined')
        
        # Build page analysis with complete audit trail
        page_analysis = {
            'selected_text_source': selected_source,
            'pdfplumber_text_length': pdfplumber_len,
            'fitz_text_length': fitz_len,
            'text_length': final_text_len,
            'table_count': table_count,
            'extraction_status': status,
            'requires_ocr': requires_ocr,
            'is_scanned_or_image': is_scanned,
        }
        
        analysis['pages'][page_num] = page_analysis
        
        # Update statistics
        if requires_ocr:
            ocr_pages.append(page_num)
        
        total_text_length += final_text_len
        total_tables += table_count
        pages_by_source[selected_source] = pages_by_source.get(selected_source, 0) + 1
    
    # Summary statistics
    analysis['summary'] = {
        'total_text_length': total_text_length,
        'average_text_per_page': round(total_text_length / analysis['total_pages'], 0) 
                                 if analysis['total_pages'] > 0 else 0,
        'total_tables_found': total_tables,
        'pages_requiring_ocr': ocr_pages,
        'ocr_page_count': len(ocr_pages),
        'successfully_extracted_pages': analysis['total_pages'] - len(ocr_pages),
        'pages_by_text_source': pages_by_source,
    }
    
    # Write JSON
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(analysis, f, indent=2, default=str)
    
    return output_file

def main():
    print("=" * 70)
    print("PDF EXTRACTION TOOL WITH PAGE-BY-PAGE COMPARISON")
    print("=" * 70)
    
    # Check availability of BOTH required libraries
    print("\nChecking required libraries...")
    pdfplumber_lib = try_pdfplumber()
    fitz_lib = try_fitz()
    
    # Safety check: both libraries required
    missing_libs = []
    if not pdfplumber_lib:
        missing_libs.append('pdfplumber')
    if not fitz_lib:
        missing_libs.append('PyMuPDF (fitz)')
    
    if missing_libs:
        print("\n" + "=" * 70)
        print("ERROR: Required libraries missing")
        print("=" * 70)
        for lib in missing_libs:
            print(f"  ✗ {lib} not available")
        
        print("\nPlease install missing libraries manually:")
        if 'pdfplumber' in missing_libs:
            print("  pip install pdfplumber")
        if 'PyMuPDF (fitz)' in missing_libs:
            print("  pip install PyMuPDF")
        
        print("\nAfter installation, run this script again.")
        print("=" * 70)
        return
    
    print(f"  ✓ All required libraries available")
    
    # Create output directory
    Path(OUTPUT_DIR).mkdir(parents=True, exist_ok=True)
    print(f"\n✓ Output directory: {OUTPUT_DIR}")
    
    # Extract from each PDF
    print("\n" + "=" * 70)
    print("EXTRACTING CASE STUDIES")
    print("=" * 70)
    
    for case_name, pdf_path in pdf_paths.items():
        print(f"\n[{case_name}]")
        
        # Verify file exists
        if not os.path.exists(pdf_path):
            print(f"  ✗ File not found: {pdf_path}")
            continue
        
        pdfplumber_result = None
        fitz_result = None
        
        # Always extract with pdfplumber first (has table support)
        if pdfplumber_lib:
            print(f"  → Extracting with pdfplumber...")
            pdfplumber_result = extract_with_pdfplumber(pdf_path)
            if not pdfplumber_result:
                print(f"  ✗ pdfplumber extraction failed")
            elif not pdfplumber_result.get('pages'):
                print(f"  ✗ pdfplumber extracted 0 pages")
                pdfplumber_result = None
        
        # Always extract with fitz if available for page-by-page comparison
        if fitz_lib:
            print(f"  → Extracting with PyMuPDF for comparison...")
            fitz_result = extract_with_fitz(pdf_path)
            if not fitz_result:
                print(f"  ✗ PyMuPDF extraction failed")
            elif not fitz_result.get('pages'):
                print(f"  ✗ PyMuPDF extracted 0 pages")
                fitz_result = None
        
        # Check if we have any extraction at all
        if not pdfplumber_result and not fitz_result:
            print(f"  ✗ Could not extract from {case_name} with either method")
            continue
        
        # Compare page-by-page and combine best results
        result = compare_pages_individually(pdfplumber_result, fitz_result)
        
        if not result or not result.get('pages'):
            print(f"  ✗ No pages extracted from {case_name}")
            continue
        
        # Flag OCR pages on the FINAL combined result
        flag_ocr_pages(result)
        
        # Calculate stats from final combined result
        ocr_count = sum(1 for p in result['pages'].values() if p.get('requires_ocr'))
        success_count = result['total_pages'] - ocr_count
        total_chars = sum(p.get('text_length', 0) for p in result['pages'].values())
        total_tables = sum(p.get('table_count', 0) for p in result['pages'].values())
        
        print(f"  ✓ Extracted {result['total_pages']} pages")
        print(f"    - Successfully extracted: {success_count} pages ({total_chars:,} chars)")
        print(f"    - Requires OCR: {ocr_count} pages")
        print(f"    - Tables found: {total_tables}")
        
        # Save outputs
        try:
            full_text_file = save_full_text(case_name, result, OUTPUT_DIR)
            tables_file = save_tables(case_name, result, OUTPUT_DIR)
            json_file = save_analysis_json(case_name, result, OUTPUT_DIR)
            
            print(f"  ✓ Saved: {case_name}_full_text.txt")
            print(f"  ✓ Saved: {case_name}_tables.txt")
            print(f"  ✓ Saved: {case_name}_analysis.json")
        except Exception as e:
            print(f"  ✗ Error saving outputs: {e}")
            import traceback
            traceback.print_exc()
    
    print("\n" + "=" * 70)
    print("EXTRACTION COMPLETE")
    print("=" * 70)
    print(f"\nOutput saved to: {OUTPUT_DIR}")
    print("\nNext steps:")
    print("  1. Review extracted content in extracted-content/<case>/")
    print("  2. Check JSON files for page-by-page comparison details")
    print("  3. For OCR-flagged pages, consider manual review or OCR tool")
    print("  4. Verify no pages or tables were silently omitted")
    print("  5. Approve content before building case study pages")

if __name__ == '__main__':
    main()
