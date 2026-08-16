type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
};

export function OtpInput({ value, onChange, onSubmit }: OtpInputProps) {
  return (
    <div>
      <label
        className="mb-2 block text-sm font-medium text-gray-700"
        htmlFor="otp"
      >
        OTP
      </label>
      <input
        className="block w-full rounded-lg border border-gray-300 px-3 py-3 text-center text-lg tracking-widest outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
        id="otp"
        inputMode="numeric"
        maxLength={6}
        onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSubmit?.();
        }}
        placeholder="000000"
        type="text"
        value={value}
      />
    </div>
  );
}
