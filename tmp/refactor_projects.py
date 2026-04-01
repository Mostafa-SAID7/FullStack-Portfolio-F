import os
import re

projects_dir = r"c:\Users\Memo\Desktop\Projects\Pulls\portfolio-new\artifacts\portfolio\src\data\projects"
files = [f for f in os.listdir(projects_dir) if f.endswith(".ts")]

summary_fields = [
    "id", "slug", "title", "description", "image", "categories", 
    "context", "status", "niche", "subNiche", "year", "featured", 
    "badge", "likes", "views", "comments"
]

def refactor_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Skip if already refactored
    if "const summary: ProjectSummary =" in content:
        print(f"Skipping {filepath} (already refactored)")
        return

    # Extract imports
    import_match = re.search(r"import type \{.*?\} from '@\/types\/project';", content, re.DOTALL)
    imports = import_match.group(0) if import_match else ""
    if imports and "ProjectSummary" not in imports:
        imports = imports.replace("LocalizedString", "LocalizedString, ProjectSummary")

    # Extract the main project object content
    project_match = re.search(r"const project = \{(.*?)\};", content, re.DOTALL)
    if not project_match:
        print(f"Could not find project object in {filepath}")
        return
    
    obj_content = project_match.group(1)
    
    # Extract individual fields using regex
    def get_field(name):
        # Match field name followed by value until next top-level field or end
        # This is a bit tricky due to nested objects (techStack, descriptions)
        # We'll use a simpler approach: split by key-value pairs at root level
        pattern = rf"\s+{name}:\s*(.*?,?)\n\s+[a-zA-Z]+:"
        m = re.search(rf"\s+{name}:\s*(.*?)[,\n]\s*[a-zA-Z]+:", obj_content + "\n  dummy:", re.DOTALL)
        if m:
            return m.group(1).strip().rstrip(',')
        return None

    # More robust extraction for nested structures
    def extract_field_block(name):
        pattern = rf"\s+{name}:\s*(.*?)\n\s+[a-zA-Z]+:"
        # Since fields can be multiline, we look for '  key:' at the start of a line as the delimiter
        # We append a dummy key to catch the last field
        full_text = obj_content + "\n  dummy:"
        search_pattern = rf"\n  {name}:\s*(.*?)\n  [a-zA-Z]+:"
        m = re.search(search_pattern, "\n" + full_text, re.DOTALL)
        if m:
            return m.group(1).strip().rstrip(',')
        return None

    fields_data = {}
    all_possible_keys = summary_fields + ["longDescription", "techStack", "githubUrl", "liveUrl", "gallery", "workType", "architecture"]
    for key in all_possible_keys:
        val = extract_field_block(key)
        if val:
            fields_data[key] = val

    # Build New Content
    new_content = imports + "\n\n"
    new_content += "const summary: ProjectSummary = {\n"
    for f in summary_fields:
        if f in fields_data:
            new_content += f"  {f}: {fields_data[f]},\n"
    new_content += "};\n\n"

    new_content += f"export const longDescription: LocalizedString = {fields_data.get('longDescription', '{}')};\n\n"
    new_content += f"export const techStack: TechStack = {fields_data.get('techStack', '{}')};\n\n"
    new_content += "export const urls = {\n"
    new_content += f"  github: {fields_data.get('githubUrl', '\"\"')},\n"
    new_content += f"  live: {fields_data.get('liveUrl', '\"\"')},\n"
    new_content += "};\n\n"
    new_content += f"export const architecture: ArchitectureType = {fields_data.get('architecture', '\"Layered\"')};\n"
    new_content += f"export const workType: ProjectWorkType = {fields_data.get('workType', '\"Initial\"')};\n"
    new_content += f"export const gallery: string[] = {fields_data.get('gallery', '[]')};\n\n"

    # Keep the rest of the file (features, changelog, etc)
    rest_of_file = content.split("export default project;")[0]
    rest_of_file = rest_of_file.split("export const features")[1] if "export const features" in rest_of_file else ""
    if rest_of_file:
        new_content += "export const features" + rest_of_file
    
    new_content += "export default summary;\n"

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Refactored {filepath}")

for file in files:
    refactor_file(os.path.join(projects_dir, file))
