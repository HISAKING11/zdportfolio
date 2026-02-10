import './Contact.css'
import resumePdf from '../assets/Resume.pdf'

function Resume() {
	return (
		<div className="section-page resume-page">
			<div className="section-glow" aria-hidden="true" />
			<div className="return-home">
				<a className="home-link" href="/">Home</a>
			</div>
			<main className="resume-card">
				<p className="resume-eyebrow">Resume</p>
				<h1 className="resume-title">Ramdinmawia Zadeng</h1>
				<p className="resume-intro">Full Stack Developer | Android | Backend</p>
				<a className="resume-download" href={resumePdf} download>
					Download Resume (PDF)
				</a>

				<section className="resume-section">
					<h2>Technical Skills</h2>
					<div className="skill-grid">
						<div className="skill-box">
							<strong>Languages</strong>
							<span>Python, Java, JavaScript</span>
						</div>
						<div className="skill-box">
							<strong>Web & Backend</strong>
							<span>HTML, CSS, React.js, Node.js, REST API, MongoDB</span>
						</div>
						<div className="skill-box">
							<strong>Mobile & Database</strong>
							<span>Flutter (Dart), Firestore, Basic SQL</span>
						</div>
						<div className="skill-box">
							<strong>Tools</strong>
							<span>GitHub, Vercel, Render</span>
						</div>
					</div>
				</section>

				<section className="resume-section">
					<h2>Projects (6)</h2>
					<ul className="resume-list">
						<li>Roster Randomizer</li>
						<li>Laser Base Security System</li>
						<li>Fake News Detection</li>
						<li>Mentorship App</li>
						<li>Church Ledger</li>
						<li>ZD Art Gallery</li>
					</ul>
				</section>

				<section className="resume-section resume-meta">
					<div>
						<h2>Preferred Role</h2>
						<p>Full Stack, Backend, Android</p>
					</div>
					<div>
						<h2>Qualification</h2>
						<p>Master Degree, 4th Rank in UG under MZU - 2024</p>
					</div>
				</section>
			</main>
		</div>
	)
}

export default Resume
