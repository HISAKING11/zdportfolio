import './About.css'
import photo from '../assets/photo.png'

function About() {
	return (
		<>
		<div className="about-page">
			<div className="about-glow" aria-hidden="true" />
			<div className="return-home">
				<a className="home-link" href="/">Home</a>
			</div>
			<main className="about-card">
				<div className="about-content">
					<p className="about-eyebrow">About</p>
					<h1 className="about-name">Ramdinmawia Zadeng</h1>
					<p className="about-summary">
						I am a full stack developer focused on crafting clean, performant web experiences
						and thoughtful product interfaces. I am encounter different type of projects IoT, Mobile, Web & AI, familier with different tech stack and always eager to learn new things. 
					</p>
					<div className="about-details">
						<div>
							<span>Career</span>
							<p>Full Stack Developer, Android Mobile</p>
						</div>
						<div>
							<span>Address</span>
							<p>Tlabung, Mizoram</p>
						</div>
					</div>
				</div>
				<div className="about-photo">
					<img src={photo} alt="Profile" />				
				</div>
			</main>
		</div>
		</>
	)
}

export default About
