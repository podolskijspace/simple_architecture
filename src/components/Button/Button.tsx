import { Button as BaseButton } from "@base-ui/react/button";
import classNames from "classnames";
import styles from "./Button.module.css";

type ButtonProps = Omit<BaseButton.Props, "className"> & {
  className?: string;
};

export function Button({ className = "", ...props }: ButtonProps) {
  return (
    <BaseButton {...props} className={classNames(styles.button, className)} />
  );
}
