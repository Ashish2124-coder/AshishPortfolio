import { useState } from 'react';
import { FiMapPin, FiMail, FiPhone, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import SectionHeader from '../Shared/SectionHeader';
import RevealOnScroll from '../Shared/RevealOnScroll';
import { profile } from '../../data/portfolioData';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!form.email.trim()) {
      next.email = 'Enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Enter a subject.';
    if (!form.message.trim()) next.message = 'Write a short message.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something"
          subtitle="Open to full stack roles and freelance collaborations. Reach out and I'll get back to you soon."
        />

        <div className="contact__grid">
          <RevealOnScroll>
            <div className="contact-info">
              <div className="contact-info__row">
                <span className="contact-info__icon"><FiMapPin /></span>
                <div>
                  <p className="contact-info__label">Location</p>
                  <p className="contact-info__value">{profile.location}</p>
                </div>
              </div>
              <div className="contact-info__row">
                <span className="contact-info__icon"><FiMail /></span>
                <div>
                  <p className="contact-info__label">Email</p>
                  <a className="contact-info__value contact-info__link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </div>
              </div>
              <div className="contact-info__row">
                <span className="contact-info__icon"><FiPhone /></span>
                <div>
                  <p className="contact-info__label">Phone</p>
                  <a className="contact-info__value contact-info__link" href={`tel:${profile.phone}`}>
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="contact-info__social">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-icon">
                  <FiGithub />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
                  <FiLinkedin />
                </a>
              </div>
            </div>
          </RevealOnScroll>

         
        </div>
      </div>
    </section>
  );
};

export default Contact;
