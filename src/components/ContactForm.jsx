import styles from "./ContactForm.module.css";
import Button from "./Button";
import { MdMessage, MdCall } from "react-icons/md";
import { HiMail } from "react-icons/hi";
import { useState } from "react";
const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");


  const onSubmit = (e) => {
    e.preventDefault();
    setName(e.target[0].value);
    setEmail(e.target[1].value);
    setText(e.target[2].value);
  }

  return (
    <section className={`${styles.container}`}>
      <div className={`${styles.contact_form}`}>
        <div className={`${styles.top_btn}`}>
          <Button
            text="VIA SUPPORT CHAT"
            icon={<MdMessage fontSize="24px" />}
          ></Button>
          <Button text="VIA CALL" icon={<MdCall fontSize="24px" />}></Button>
        </div>
        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<HiMail fontSize="24px" />}
        ></Button>
        <form onSubmit={onSubmit}>
          <div className={styles.form_control}>
            <label htmlFor="Name">Name</label>
            <input type="text" name="name" required/>
          </div>
          <div className={styles.form_control}>
            <label htmlFor="Email">Email</label>
            <input type="email" name="name" required/>
          </div>
          <div className={styles.form_control}>
            <label htmlFor="Email">Text</label>
            <textarea name="text" rows={7} required></textarea>
          </div>
          <div style={{
            display: "flex",
            justifyContent: "end",

            
          }}>
            <Button text="SUBMIT BUTTON"></Button>
          </div>
          <div>
            <h3>Submitted Data:</h3>
            <p><strong>Name:</strong> {name}</p>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Text:</strong> {text}</p>
          </div>
        </form>
      </div>
      <div className={`${styles.contactImage}`}>
        <img src="./public/images/contact.svg" alt="" />
      </div>
    </section>
  );
};

export default ContactForm;
