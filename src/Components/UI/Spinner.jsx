



const Spinner = ({size = "h-8 w-8", className = ""}) => {
  return (
    <div className={`${className}`}>
      <div className={` border-3 animate-spin  border-white rounded-full ${size} border-t-transparent`}></div>
    </div>
  )
}

export default Spinner
