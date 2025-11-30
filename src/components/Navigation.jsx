import styles from "./Navigation.module.css";
const Navigation = () => {
  // console.log(styles);
  return (
    <div>
      <nav className={`${styles.navigation} container`}>
        <div className="logo">
          <img src="./public/images/logo.png" alt="do some coding logo" />
        </div>
        <ul className={styles.listitem}>
          <li>HOME</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
      </nav>
    </div>
  );
};

export default Navigation;
