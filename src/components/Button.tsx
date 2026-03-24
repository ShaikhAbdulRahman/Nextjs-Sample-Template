type ButtonProps = {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
};

const Button = ({ label, onClick, variant = 'primary' }: ButtonProps) => {
  const base = 'rounded px-4 py-2 font-medium transition-colors';
  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  };

  return (
    <button className={`${base} ${styles[variant]}`} type="button" onClick={onClick}>
      {label}
    </button>
  );
};

Button.defaultProps = {
  onClick: undefined,
  variant: 'primary',
};

export default Button;
