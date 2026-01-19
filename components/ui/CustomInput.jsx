function CustomInput({ placeholder, type = "text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full border border-accent/40 rounded-full px-6 py-4 outline-none hover:border-primary focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all duration-500 text-sm placeholder:text-gray-300 font-body"
    />
  );
}

export default CustomInput;