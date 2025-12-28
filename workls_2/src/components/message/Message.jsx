const Message = ({ show, text }) => {
    if (!show) return null

    return <p className="warning">{text}</p>
}
export default Message