import { useState } from 'react'
import './Contact.css'

function Contact() {
	const [showContacts, setShowContacts] = useState(false)

	return (
		<div className="section-page contact-page">
			<div className="section-glow" aria-hidden="true" />
			<div className="return-home">
				<a className="home-link" href="/">Home</a>
			</div>
			<h1 className="contact-title">Welcome my friend</h1>
			<p className="contact-subtitle">Any ideas? Come lets discuss and implant to the real world.</p>
			<div className="contact-orbit">
				<button
					className="contact-toggle"
					onClick={() => setShowContacts((prev) => !prev)}
					aria-expanded={showContacts}
					type="button"
				>
					Contact
				</button>
				<div className={`contact-panel ${showContacts ? 'is-open' : ''}`} role="list">
					<a className="contact-link instagram" href="https://www.instagram.com/_yuzuhisa_11/" target="_blank" rel="noreferrer" role="listitem">
						<span className="contact-icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="Instagram">
								<path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7Zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm6-2.25a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
							</svg>
						</span>
						<span>Instagram</span>
					</a>
					<a className="contact-link telegram" href="https://t.me/yuzuking11" target="_blank" rel="noreferrer" role="listitem">
						<span className="contact-icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="Telegram">
								<path d="M21.5 4.5 19 20.5a2 2 0 0 1-3.1 1.2l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.6 10.2-9.2c.4-.4-.1-.7-.6-.4L6 12.5l-4.8-1.5a1.2 1.2 0 0 1-.1-2.3l18.6-4.9c.9-.2 1.7.5 1.8 1.7Z" />
							</svg>
						</span>
						<span>Telegram</span>
					</a>
					<a className="contact-link linkedin" href="https://www.linkedin.com/in/ramdinmawia-zadeng-075444306/" target="_blank" rel="noreferrer" role="listitem">
						<span className="contact-icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="LinkedIn">
								<path d="M6.94 6.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.5 8.5h2.88V20H3.5V8.5Zm6.52 0h2.76v1.56h.04c.38-.72 1.32-1.48 2.72-1.48 2.92 0 3.46 1.92 3.46 4.42V20h-2.88v-5.46c0-1.3-.02-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88V20h-2.88V8.5Z" />
							</svg>
						</span>
						<span>LinkedIn</span>
					</a>
					<a className="contact-link github" href="https://github.com/HISAKING11" target="_blank" rel="noreferrer" role="listitem">
						<span className="contact-icon" aria-hidden="true">
							<svg viewBox="0 0 24 24" role="img" aria-label="GitHub">
								<path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.36-1.2-3.36-1.2-.46-1.18-1.12-1.5-1.12-1.5-.92-.62.08-.6.08-.6 1.02.08 1.56 1.06 1.56 1.06.9 1.56 2.36 1.1 2.94.84.1-.66.36-1.1.66-1.36-2.22-.26-4.56-1.12-4.56-4.96 0-1.1.4-2 1.06-2.72-.1-.26-.46-1.3.1-2.7 0 0 .86-.28 2.8 1.04a9.6 9.6 0 0 1 5.1 0c1.94-1.32 2.8-1.04 2.8-1.04.56 1.4.2 2.44.1 2.7.66.72 1.06 1.62 1.06 2.72 0 3.86-2.34 4.7-4.56 4.96.38.32.72.94.72 1.9v2.82c0 .26.18.58.68.48A10 10 0 0 0 12 2Z" />
							</svg>
						</span>
						<span>GitHub</span>
					</a>
				</div>
			</div>
		</div>
	)
}

export default Contact
