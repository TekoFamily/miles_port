export default function Button({ children, variant = 'primary', className = '', ...props }) {
    const baseStyles = 'btn';
    const variants = {
        primary: 'primary',
        outline: 'outline'
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
}
