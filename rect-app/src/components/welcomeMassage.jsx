function WelcomeMessage({ username, isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <h3>Welcome back, {username}!</h3>
      ) : (
        <h3>Please log in.</h3>
      )}
    </div>
  );
}

export default WelcomeMessage;