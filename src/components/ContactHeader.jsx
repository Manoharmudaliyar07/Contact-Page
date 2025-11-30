import styles from "./ContactHeader.module.css"

const ContactHeader = () => {
  return (
    <div className={`${styles.contactSection} container`}>
      <h1>CONTACT US</h1>
      <p>
        WE’RE ALWAYS HERE TO HELP YOU WITH ANY QUESTIONS OR CONCERNS. WHETHER
        YOU NEED SUPPORT, HAVE FEEDBACK, OR WANT TO LEARN MORE ABOUT OUR
        SERVICES, FEEL FREE TO REACH OUT. OUR TEAM IS DEDICATED TO RESPONDING
        QUICKLY AND PROVIDING THE BEST ASSISTANCE POSSIBLE. CONTACT US ANYTIME —
        WE’D LOVE TO HEAR FROM YOU!
      </p>
    </div>
  );
};

export default ContactHeader;
