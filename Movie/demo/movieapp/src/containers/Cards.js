import React from 'react';
import '../CssFolders/Cards.css';

const Cards = () => {
  return (
    <div>
      <div className="card" style={{ width: "18rem" }}>
        <img
          src="https://upload.wikimedia.org/wikipedia/en/1/1d/Sita_Ramam.jpg"
          className="card-img-top"
          alt="Sita Ramam Poster"
        />
        <div className="card-body">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Some quick example text to build on the card title and make up the bulk of the card's content.
          </p>
          <button className="btn btn-primary">Go somewhere</button>
        </div>
      </div>
    </div>
  );
};

export default Cards;

