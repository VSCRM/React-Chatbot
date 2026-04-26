import { useState } from 'react';
import ChatMessages from './components/chats/ChatMessages';
import ChatInput from './components/chats/ChatInput';
import './index.css';

function App() {
	const [chatMessages, setChatMessages] = useState([

	]);

	return (
		<div className="app-container">
			<ChatMessages chatMessages={chatMessages} />
			<ChatInput
				chatMessages={chatMessages}
				setChatMessages={setChatMessages}
			/>
		</div>
	);
}

export default App;
