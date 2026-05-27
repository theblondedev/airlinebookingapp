
type Props = {
  name: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};
export default function TextInput({ name, label, value, placeholder, onChange }: Props) {
  return (
    <label>
      <b>{label}</b><br />
      <input type="text" name={name} value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}