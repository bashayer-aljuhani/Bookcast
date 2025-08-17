import React from "react";

function DashboardMain({ favorites }) {
  const dummyPurchases = 5;
  const totalBooks = 50;

  return (
    <main className="dashboard-main">
      <h1>Welcome back! 👋</h1>

      <div className="dashboard-cards row">
        <div className="card-box col-lg-4">
          <h4>💛 Favorites</h4>
          <p>{favorites.length}</p>
        </div>

        <div className="card-box col-lg-4">
          <h4>🛒 Purchases</h4>
          <p>{dummyPurchases}</p>
        </div>

        <div className="card-box col-lg-4">
          <h4>📚 Total Books</h4>
          <p>{totalBooks}</p>
        </div>
      </div>
    </main>
  );
}

export default DashboardMain;
