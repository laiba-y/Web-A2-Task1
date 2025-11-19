import React, { useState, useRef, useEffect } from 'react';

const AIChatBox = () => {
    const [messages, setMessages] = useState([
        {
            text: "Hello! I'm here to help you with information about our dance, painting, and guitar classes. I can tell you about schedules, pricing, and answer any questions about our studio. What would you like to know?",
            sender: 'bot'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const studioInfo = {
        danceClasses: [
            "Ballet Basics - Monday & Wednesday 10:00 AM (Beginner)",
            "Hip Hop Fusion - Monday 6:00 PM (Intermediate)", 
            "Contemporary Dance - Wednesday 4:00 PM (All Levels)",
            "Salsa & Latin Rhythms - Wednesday 7:00 PM (Beginner)",
            "Jazz Technique - Friday 5:00 PM (Intermediate)",
            "Zumba Fitness - Friday 7:00 PM (All Levels)"
        ],
        paintingClasses: [
            "Watercolor Basics - Tuesday 10:00 AM (Beginner)",
            "Oil Painting - Thursday 2:00 PM (Intermediate)",
            "Acrylic Techniques - Saturday 11:00 AM (All Levels)",
            "Portrait Drawing - Sunday 1:00 PM (Advanced)"
        ],
        guitarClasses: [
            "Beginner Guitar - Thursday 4:00 PM",
            "Intermediate Guitar - Saturday 2:00 PM", 
            "Advanced Techniques - Sunday 3:00 PM",
            "Group Guitar Lessons - Saturday 10:00 AM"
        ],
        pricing: {
            "Single Class": "$25",
            "4-Class Pack": "$90 ($22.50 per class)",
            "8-Class Pack": "$160 ($20 per class)", 
            "Monthly Unlimited": "$200",
            "Private Lessons": "$45 per hour"
        },
        contact: {
            "Phone": "(555) 123-4567",
            "Email": "info@artstudio.com",
            "Address": "123 Art Street, Creative City",
            "Hours": "Mon-Fri 9AM-9PM, Sat-Sun 10AM-6PM"
        },
        instructors: {
            "Dance": "Maria Rodriguez (Ballet), James Wilson (Hip Hop), Sophie Chen (Contemporary)",
            "Painting": "David Kim (Watercolor), Sarah Martinez (Oil Painting)",
            "Guitar": "Mike Johnson (Beginner), Lisa Chen (Advanced)"
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Free AI API using Hugging Face Inference API (no token required for some models)
    const getAIResponse = async (userMessage) => {
        try {
            // Using a free model that doesn't require API key
            const response = await fetch(
                'https://api-inference.huggingface.co/models/microsoft/DialoGPT-small',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        inputs: {
                            "past_user_inputs": [],
                            "generated_responses": [],
                            "text": `You are a helpful Art Studio assistant. A user asks: "${userMessage}". 
                                    Our studio offers dance classes (ballet, hip hop, contemporary, salsa, jazz, zumba), 
                                    painting classes (watercolor, oil, acrylic, portrait), and guitar lessons. 
                                    We have pricing: single class $25, 4-class pack $90, 8-class pack $160, monthly unlimited $200.
                                    Contact: phone (555) 123-4567, email info@artstudio.com, address 123 Art Street.
                                    Provide helpful, friendly information about our services. Keep responses under 150 words.`
                        },
                        parameters: {
                            max_length: 150,
                            temperature: 0.7,
                            do_sample: true
                        }
                    }),
                }
            );

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            
            // Handle different response formats from Hugging Face
            if (data.generated_text) {
                return data.generated_text;
            } else if (data[0] && data[0].generated_text) {
                return data[0].generated_text;
            } else {
                throw new Error('Unexpected API response format');
            }
            
        } catch (error) {
            console.log('AI API failed, using local response:', error.message);
            return generateLocalResponse(userMessage);
        }
    };

    // Enhanced local response system
    const generateLocalResponse = (userMessage) => {
        const message = userMessage.toLowerCase();
        
        if (message.includes('dance') || message.includes('ballet') || message.includes('hip hop') || message.includes('salsa')) {
            return `We offer amazing dance classes! 🕺💃\n\n${studioInfo.danceClasses.map(c => `• ${c}`).join('\n')}\n\nOur professional instructors have years of experience and all classes include warm-up, technique training, and choreography. Perfect for building confidence and fitness!`;
        }
        
        if (message.includes('paint') || message.includes('watercolor') || message.includes('oil') || message.includes('acrylic')) {
            return `Get creative with our painting classes! 🎨\n\n${studioInfo.paintingClasses.map(c => `• ${c}`).join('\n')}\n\nAll materials are provided for your first class. We work with various mediums and techniques in a relaxing, inspiring environment.`;
        }
        
        if (message.includes('guitar') || message.includes('music') || message.includes('instrument')) {
            return `Strum your way to musical mastery! 🎸\n\n${studioInfo.guitarClasses.map(c => `• ${c}`).join('\n')}\n\nBring your own guitar or use one of ours. We cover everything from basic chords to advanced techniques and song performance.`;
        }
        
        if (message.includes('price') || message.includes('cost') || message.includes('how much') || message.includes('fee')) {
            return `Our affordable pricing options: 💰\n${Object.entries(studioInfo.pricing).map(([key, value]) => `• ${key}: ${value}`).join('\n')}\n\nWe also offer family discounts, student rates, and payment plans! Great value for quality instruction.`;
        }
        
        if (message.includes('schedule') || message.includes('when') || message.includes('time') || message.includes('available')) {
            return `We have flexible scheduling! ⏰ Morning, afternoon, and evening classes available throughout the week. You can view our complete class schedule on our website. Which type of class are you interested in?`;
        }
        
        if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('where') || message.includes('location')) {
            return `Get in touch with us! 📞\n${Object.entries(studioInfo.contact).map(([key, value]) => `• ${key}: ${value}`).join('\n')}\n\nWe're located in the Creative District with plenty of parking. Feel free to call, email, or visit during our business hours!`;
        }
        
        if (message.includes('beginner') || message.includes('new') || message.includes('start') || message.includes('experience')) {
            return `Perfect for beginners! 🌟 We offer:\n• Ballet Basics (Mon/Wed 10AM)\n• Salsa & Latin Rhythms (Wed 7PM)\n• Watercolor Basics (Tue 10AM)\n• Beginner Guitar (Thu 4PM)\n\nNo experience needed - we'll guide you every step of the way in a supportive, friendly environment!`;
        }
        
        if (message.includes('instructor') || message.includes('teacher') || message.includes('who teaches')) {
            return `Our amazing instructors: 👩‍🏫👨‍🏫\n${Object.entries(studioInfo.instructors).map(([key, value]) => `• ${key}: ${value}`).join('\n')}\n\nAll our instructors are professional artists and educators passionate about sharing their skills and helping you succeed!`;
        }
        
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return "Hello there! 👋 I'm your Art Studio assistant. I can help you with information about our dance, painting, and guitar classes, schedules, pricing, instructors, and registration. What would you like to know today?";
        }
        
        if (message.includes('thank') || message.includes('thanks')) {
            return "You're welcome! 😊 I'm happy to help. Is there anything else you'd like to know about our art studio classes or services?";
        }
        
        return "Thanks for your question! 🤔 I can help you with information about our dance, painting, and guitar classes, schedules, pricing, instructors, registration process, and studio facilities. Could you tell me what specifically you'd like to know more about?";
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim()) return;

        // Add user message
        const newMessages = [...messages, { text: inputValue, sender: 'user' }];
        setMessages(newMessages);
        setInputValue('');
        setIsLoading(true);

        try {
            const response = await getAIResponse(inputValue);
            setMessages([...newMessages, { text: response, sender: 'bot' }]);
        } catch (error) {
            const fallbackResponse = generateLocalResponse(inputValue);
            setMessages([...newMessages, { text: fallbackResponse, sender: 'bot' }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSuggestedQuestion = (question) => {
        setInputValue(question);
        setTimeout(() => {
            handleSendMessage();
        }, 100);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    const clearChat = () => {
        setMessages([{
            text: "Hello! I'm here to help you with information about our dance, painting, and guitar classes. I can tell you about schedules, pricing, and answer any questions about our studio. What would you like to know?",
            sender: 'bot'
        }]);
    };

    return (
        <section className="ai-chat-section">
            <div className="container">
                <div className="ai-chat-container">
                    <div className="ai-chat-header">
                        <h3>🎨 Art Studio AI Assistant</h3>
                        <p>Ask me about classes, schedules, pricing, and more!</p>
                        <button 
                            onClick={clearChat}
                            className="clear-chat-btn"
                            title="Clear conversation"
                        >
                            🔄 Clear Chat
                        </button>
                    </div>
                    
                    <div className="suggested-questions">
                        <button 
                            className="suggested-question" 
                            onClick={() => handleSuggestedQuestion("What dance classes do you offer?")}
                        >
                            💃 Dance Classes
                        </button>
                        <button 
                            className="suggested-question" 
                            onClick={() => handleSuggestedQuestion("What are your painting class schedules?")}
                        >
                            🎨 Painting Schedule
                        </button>
                        <button 
                            className="suggested-question" 
                            onClick={() => handleSuggestedQuestion("How much do guitar lessons cost?")}
                        >
                            🎸 Guitar Pricing
                        </button>
                        <button 
                            className="suggested-question" 
                            onClick={() => handleSuggestedQuestion("Do you offer beginner classes?")}
                        >
                            🌟 Beginner Classes
                        </button>
                    </div>

                    <div className="ai-chat-messages">
                        {messages.map((message, index) => (
                            <div key={index} className={`message ${message.sender}-message`}>
                                <strong>{message.sender === 'user' ? 'You' : 'Art Studio AI'}:</strong> 
                                <div className="message-text">{message.text}</div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="typing-indicator">
                                <div className="typing-dots">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                Art Studio AI is thinking...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="ai-chat-input">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about classes, schedules, pricing, instructors..."
                            disabled={isLoading}
                        />
                        <button 
                            onClick={handleSendMessage} 
                            disabled={isLoading || !inputValue.trim()}
                            className="send-button"
                        >
                            {isLoading ? '⏳' : '📤'} Send
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIChatBox;