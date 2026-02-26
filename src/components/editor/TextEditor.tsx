type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  editorType: "manuscript" | "plot";   // ← 追加
};

function TextEditor({ value, onChange, placeholder, editorType }: Props) {
  return (
    <textarea
      className="text-editor"
      data-editor-type={editorType}   // ← 追加
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default TextEditor;