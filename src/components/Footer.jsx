export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© <span id="year">{new Date().getFullYear()}</span> 杨波</p>
      </div>
    </footer>
  );
}
