interface InputErrorType {
  text: string;
}

export default function InputError({ text = '' }: InputErrorType) {
  return (
    <p
      className={`w-full text-start text-sm font-medium text-red-500 my-1 ${
        !text ? 'hidden' : ''
      }`}
    >
      {text}
    </p>
  );
}
