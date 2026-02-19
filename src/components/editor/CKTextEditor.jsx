import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

function uploadAdapterPlugin(editor) {
  editor.plugins.get("FileRepository").createUploadAdapter = (loader) => {
    return {
      upload: async () => {
        const file = await loader.file;

        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve({ default: reader.result });
          reader.readAsDataURL(file);
        });
      },
    };
  };
}


export default function CKTextEditor({
  value = "",
  onChange,
  placeholder = "Start typing...",
  height = "300px",
}) {
  return (
    <div className="rounded-xl border border-gray-300 bg-white">
      <CKEditor
        editor={ClassicEditor}
        data={value}
       config={{
              placeholder: "Write content here...",
              extraPlugins: [uploadAdapterPlugin],
              /* ✅ FIX HEADING SHIFT */
              heading: {
                options: [
                  { model: "paragraph", title: "Paragraph", class: "ck-heading_paragraph" },
                  { model: "heading1", view: "h1", title: "Heading 1", class: "ck-heading_heading1" },
                  { model: "heading2", view: "h2", title: "Heading 2", class: "ck-heading_heading2" },
                  { model: "heading3", view: "h3", title: "Heading 3", class: "ck-heading_heading3" },
                ],
              },

              /* ✅ FULL CMS TOOLBAR */
              toolbar: [
                "heading",
                "|",
                "bold",
                "italic",
                "underline",
                "strikethrough",
                "|",
                "link",
                "blockQuote",
                "codeBlock",
                "|",
                "bulletedList",
                "numberedList",
                "todoList",
                "|",
                "outdent",
                "indent",
                "|",
                "insertTable",
                "imageUpload",
                "mediaEmbed",
                "|",
                "undo",
                "redo",
              ],

              /* ✅ TABLE TOOLS */
              table: {
                contentToolbar: [
                  "tableColumn",
                  "tableRow",
                  "mergeTableCells",
                ],
              },

              /* ✅ LINK SETTINGS */
              link: {
                addTargetToExternalLinks: true,
              },

              /* ✅ IMAGE SETTINGS */
              image: {
                toolbar: [
                  "imageTextAlternative",
                  "imageStyle:inline",
                  "imageStyle:block",
                  "imageStyle:side",
                ],
              },
            }}
        onChange={(event, editor) => {
          const data = editor.getData();
          onChange?.(data);
        }}
        onReady={(editor) => {
          editor.editing.view.change((writer) => {
            writer.setStyle(
              "min-height",
              height,
              editor.editing.view.document.getRoot()
            );
          });
        }}
      />
    </div>
  );
}
