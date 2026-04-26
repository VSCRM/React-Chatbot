export default function ChatMessage({ message, sender }) {
	return (
		<div classname={
			sender === 'user'
				? 'chat-message-user'
				: 'chat-message-robot'
		}>
			{sender === 'robot' && (
				<img src="robot.png"
					className="chat-message-profile"
					alt="robot" />
			)}
			<div className="chat-message-text">
				{message}
			</div>
			{sender === 'user' && (
				<img src="user.png"
					className="chat-message-profile"
					alt="user" />
			)}

		</div>
	)
}
