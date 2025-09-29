import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.left}>
          <h4 style={styles.title}>Generic Listing Platform</h4>
          <p style={styles.text}>© 2025 Generic Listing. All rights reserved.</p>
        </div>

        <div style={styles.center}>
          <ul style={styles.list}>
            <li><a href="/about" style={styles.link}>About</a></li>
            <li><a href="/contact" style={styles.link}>Contact</a></li>
            <li><a href="/privacy" style={styles.link}>Privacy</a></li>
            <li><a href="/terms" style={styles.link}>Terms</a></li>
          </ul>
        </div>

        <div style={styles.right}>
          <div style={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={styles.socialLink}>Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.socialLink}>Twitter</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.socialLink}>LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#ccc",
    padding: "20px 10px",
    fontSize: "14px",
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1000px",
    margin: "0 auto",
    flexWrap: "wrap",
  },
  left: {
    flex: "1 1 200px",
    marginBottom: "10px",
  },
  center: {
    flex: "1 1 150px",
    marginBottom: "10px",
    textAlign: "center",
  },
  right: {
    flex: "1 1 200px",
    marginBottom: "10px",
    textAlign: "right",
  },
  title: {
    fontSize: "16px",
    marginBottom: "5px",
  },
  text: {
    margin: 0,
    fontSize: "12px",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    display: "inline-block",
    margin: "0 5px",
    fontSize: "13px",
  },
  socialIcons: {
    display: "flex",
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  socialLink: {
    color: "#ccc",
    textDecoration: "none",
    marginLeft: "10px",
    fontSize: "13px",
  },
};

export default Footer;
