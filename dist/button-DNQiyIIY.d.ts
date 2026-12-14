import * as class_variance_authority_types from 'class-variance-authority/types';

declare const buttonVariants: (props?: ({
    variant?: "primary" | "secondary" | "intranet-primary" | "intranet-secondary" | null | undefined;
    size?: "sm" | "md" | "lg" | null | undefined;
    rounded?: "sm" | "md" | "lg" | "none" | "full" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type ButtonRoundedOption = "none" | "sm" | "md" | "lg" | "full";
type ButtonVariant = "primary" | "secondary" | "intranet-primary" | "intranet-secondary";
type ButtonTheme = "default" | "intranet";

export { buttonVariants as b };
export type { ButtonRoundedOption as B, ButtonTheme as a, ButtonVariant as c };
