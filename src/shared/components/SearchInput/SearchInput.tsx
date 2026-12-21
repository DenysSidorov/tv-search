import { useId, type ComponentPropsWithRef, type FormEvent } from 'react';
import clsx from 'clsx';
import styles from './SearchInput.module.scss';

type SearchInputProps = Omit<ComponentPropsWithRef<'input'>, 'id' | 'type' | 'onSubmit'> & {
  label: string;
  onSubmit: () => void;
};

export function SearchInput({ label, onSubmit, className, ...inputProps }: SearchInputProps) {
  const id = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className={clsx(styles.input, className)}
        autoComplete="off"
        enterKeyHint="search"
        spellCheck={false}
        {...inputProps}
      />
    </form>
  );
}
