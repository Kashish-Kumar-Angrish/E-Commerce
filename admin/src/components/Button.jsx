
const Button = ({value, type = "button", ...props}) => {
  return (
    <button {...props} type={type} className="w-fit rounded-full bg-gray-600 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700 sm:px-7 sm:text-sm cursor-pointer">
      {value}
    </button>
  )
}

export default Button