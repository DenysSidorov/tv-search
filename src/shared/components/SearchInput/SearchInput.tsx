import type { FormEvent } from 'react';
import styles from './SearchInput.module.scss';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  label: string;
  placeholder: string;
}

export function SearchInput({ value, onChange, onSubmit, placeholder, label }: SearchInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="show-search" className="visually-hidden">
          {label}
      </label>
      <input
        id="show-search"
        className={styles.input}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        spellCheck={false}
      />
    </form>
  );
}
