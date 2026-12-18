import Button from '@mui/material/Button';

export default function Btn({ variant, color, children }) {
    return (
        <Button variant={variant} color={color}>{children}</Button>
    )
}