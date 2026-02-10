import './Project.css'
import mentorship from '../assets/mentorship.png'
import zdart from '../assets/zdart.png'
import ChurchLedger from '../assets/churchledger.png'

function Project() {
	return (
		<div className="section-page">
			<div className="section-glow" aria-hidden="true" />
			<div className="return-home">
				<a className="home-link" href="/">Home</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>Roster Randomizer</h2>
					<p>Windows Application which is to solve the problem of randomizing rosters efficiently.</p>
				</div>
				<a className="project-media is-unavailable" href="#" aria-label="Roster Randomizer">
					<img src="/assets/project-1.png" alt="Roster Randomizer" />
				</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>Laser Base Security System</h2>
					<p>IoT Base Project, to secure target area using Arduino Nano(microprocessor) and laser </p>
				</div>
				<a className="project-media is-unavailable" href="#" aria-label="Laser Base Security System">
					<img src="/assets/project-2.png" alt="Laser Base Security System" />
				</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>Fake News Detaction</h2>
					<p>Classification AI, using Python to detect fake news articles.</p>
				</div>
				<a className="project-media is-unavailable" href="#" aria-label="Fake News Detaction">
					<img src="/assets/project-3.png" alt="Fake News Detaction" />
				</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>Mentorship App</h2>
					<p>Flutter mobile application to connect mentors and mentees for skill development and career guidance.</p>
				</div>
				<a className="project-media" href="#" aria-label="Mentorship App">
					<img src={mentorship} alt="Mentorship App" />
				</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>Church Ledger</h2>
					<p>Application to manage church records and finances with well maintain statements efficiently.</p>
				</div>
				<a className="project-media" href="#" aria-label="Church Ledger">
					<img src={ChurchLedger} alt="Church Ledger" />
				</a>
			</div>
			<div className="project-card">
				<div className="project-content">
					<h2>ZD Art Gallery</h2>
					<p>Online platform to showcase artworks with a space to display their creations.</p>
				</div>
				<a className="project-media" href="http://zdartgallery.vercel.app" aria-label="ZD Art Gallery">
					<img src={zdart} alt="ZD Art Gallery" />
				</a>
			</div>
		</div>
	)
}

export default Project
