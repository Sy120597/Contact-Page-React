import styles from './Contact.module.css'
import Button from '../Button/Button'
import { MdMessage } from 'react-icons/md'
import { FaPhoneAlt } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { useState } from 'react'

const ContactForm = () => {
  const [loading, setLoading] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)

    const formData = new FormData(event.target)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      text: formData.get('text'),
    }

    try {
      const response = await fetch('YOUR_GOOGLE_SCRIPT_WEB_APP_URL', {
        method: 'POST',
        body: new URLSearchParams(data),
      })

      const result = await response.json()
      if (result.status === 'success') {
        alert('Message sent successfully!')
        event.target.reset()
      } else {
        alert('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error sending message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_button}>
          <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="20px" />} />
          <a href="tel:+1234567890">
            <Button text="VIA CALL" icon={<FaPhoneAlt fontSize="20px" />} />
          </a>
        </div>

        <div className={styles.email_button}>
          <a href="mailto:sy120597@bbdec.ac.in">
            <Button isOutline={true} text="VIA EMAIL FORM" icon={<HiMail fontSize="20px" />} />
          </a>
        </div>

        <form onSubmit={onSubmit}>
          <div className={styles.form_control}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="text">Message</label>
            <textarea id="text" name="text" rows="5" required />
          </div>

          <div className={styles.submit_button}>
            <Button
              text={loading ? "SENDING..." : "SEND MESSAGE"}
              icon={<MdMessage fontSize="20px" />}
              disabled={loading}
            />
          </div>
        </form>
      </div>

      <div className={styles.contact_image}>
        <img src="/images/image.png" alt="Contact" />
      </div>
    </section>
  )
}

export default ContactForm
