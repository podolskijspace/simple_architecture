import { Input as BaseInput } from "@base-ui/react/input";
import { useId } from "react";
import classNames from "classnames";
import styles from "./Input.module.css";

type InputProps = Omit<BaseInput.Props, "className"> & {
  label: string;
  className?: string;
};

export function Input({ label, id, className = "", ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <BaseInput
        {...props}
        id={inputId}
        className={classNames(styles.input, className)}
      />
    </div>
  );
}
