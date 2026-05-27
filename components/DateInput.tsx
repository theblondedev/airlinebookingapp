

type Props = {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export default function DateInput({ name, label, value, onChange }: Props) {
  return (
         <label>
      <b>{label}</b><br />
      <input type="date" name={name} value={value}
        onChange={(e) => onChange(e.target.value)} />
        </label>
  );
    }