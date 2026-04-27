import robotImg from '../../assets/robot.png';
import userImg from '../../assets/user.png';
import './ChatMessage.css'

export default function ChatMessage({ message, sender }) {
	const avatar = sender === 'robot' ? robotImg : userImg;

	return (
		<div className={
			sender === 'user'
				? 'chat-message-user'
				: 'chat-message-robot'
		}>
			{sender === 'robot' && (
				<img
					src={avatar}
					className="chat-message-profile"
					alt="robot"
				/>
			)}
			<div className="chat-message-text">
				{message}
			</div>
			{sender === 'user' && (
				<img
					src={avatar}
					className="chat-message-profile"
					alt="user"
				/>
			)}
		</div>
	);
}
