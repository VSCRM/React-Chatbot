import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css'

export default function ChatInput({ chatMessages, setChatMessages }) {
	const [inputText, setInputText] = useState('');

	const sendMessage = () => {
		if (!inputText.trim()) return;

		const userMessage = {
			message: inputText,
			sender: 'user',
			id: crypto.randomUUID()
		};

		const newChatMessages = [...chatMessages, userMessage];
		setChatMessages(newChatMessages);

		const response = Chatbot.getResponse(inputText);

		setChatMessages([
			...newChatMessages,
			{
				message: response,
				sender: 'robot',
				id: crypto.randomUUID()
			}
		]);

		setInputText('');
	};

	return (
		<div className="chat-input-container">
			<input
				placeholder="Send a message to Chatbot"
				className="chat-input"
				value={inputText}
				onChange={(e) => setInputText(e.target.value)}
				onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
			/>
			<button onClick={sendMessage} className="send-button">
				Send
			</button>
		</div>
	);
}
