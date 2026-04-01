import os
import re

PROJECTS_DIR = 'src/data/projects'

def fix_summary_syntax(summary_text):
    """
    Adds missing commas between key-value pairs in the summary object.
    """
    lines = summary_text.split('\n')
    fixed_lines = []
    
    for i, line in enumerate(lines):
        trimmed = line.strip()
        # If line ends with a value but no comma, and it's not the last line of the object
        if trimmed and not trimmed.endswith(',') and not trimmed.endswith('{') and not trimmed.endswith('}') and not trimmed.endswith(';'):
            # Check if next non-empty line starts a new key
            next_line_has_key = False
            for j in range(i + 1, len(lines)):
                if lines[j].strip():
                    if ':' in lines[j] or lines[j].strip().startswith('}'):
                        next_line_has_key = True
                    break
            
            if next_line_has_key:
                line = line + ','
        
        fixed_lines.append(line)
    
    return '\n'.join(fixed_lines)

def process_file(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Identify the populated summary (the one with properties)
    summary_matches = list(re.finditer(r'const summary: ProjectSummary = \{([\s\S]+?)\};', content))
    if not summary_matches:
        print(f"Skipping {os.path.basename(file_path)}: No summary found.")
        return

    # Find the summary that has content (more than just whitespace or an empty object)
    populated_summary_match = None
    for match in summary_matches:
        if len(match.group(1).strip()) > 20: # Arbitrary "non-empty" threshold
            populated_summary_match = match
            break
    
    if not populated_summary_match:
        populated_summary_match = summary_matches[0]

    raw_summary = populated_summary_match.group(0)
    fixed_summary = fix_summary_syntax(raw_summary)

    # 2. Extract all 'export const' declarations
    # Use a regex that matches from 'export const' until a closing ';' that is followed by a newline or end of string
    exports = re.findall(r'export const [\s\S]+?;(?=\n|$)', content)
    unique_exports = []
    seen_export_names = set()
    
    for exp in exports:
        name_match = re.search(r'export const (\w+)', exp)
        if name_match:
            name = name_match.group(1)
            if name not in seen_export_names:
                unique_exports.append(exp.strip())
                seen_export_names.add(name)

    # 3. Assemble new content
    imports = """import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString, ProjectSummary
} from '@/types/project';"""

    new_content = [imports, fixed_summary]
    new_content.extend(unique_exports)
    new_content.append("export default summary;")

    final_text = '\n\n'.join(new_content) + '\n'
    
    # Final sanity check: remove duplicate 'summary' assignments if any slipped through
    final_text = re.sub(r'(export default summary;\n)+', 'export default summary;\n', final_text)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(final_text)
    print(f"Fixed: {os.path.basename(file_path)}")

def main():
    if not os.path.exists(PROJECTS_DIR):
        print(f"Directory not found: {PROJECTS_DIR}")
        return

    for filename in os.listdir(PROJECTS_DIR):
        if filename.endswith('.ts'):
            process_file(os.path.join(PROJECTS_DIR, filename))

if __name__ == '__main__':
    main()
