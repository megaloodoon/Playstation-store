import { ComponentProps } from "react"

type TVariant = "primary" | "secondary" | "danger" | "warning" | "seccess"



type TButton = ComponentProps<"button"> & {
    variant?: TVariant
}


function Button({ children, variant, ...rest }: TButton) {





    return (
        <button {...rest} style={{ borderRadius: "6px", padding: "4px 8px" , ...checkVariant(variant) }}> {children} </button >
    );
}

export default Button

function checkVariant(variant?: TVariant) {
    if (variant === 'primary') {
        return { backgroundColor: "blue", color: "white" };
    }
    else if (variant === 'secondary') {
        return { backgroundColor: "gray", color: "gray" };
    }
    else if (variant === 'danger') {
        return { backgroundColor: "red", color: "white" };
    }
    else if (variant === 'seccess') {
        return { backgroundColor: "green", color: "white" };
    }
    else if (variant === 'warning') {
        return { backgroundColor: "red", color: "white" };
    }
}
