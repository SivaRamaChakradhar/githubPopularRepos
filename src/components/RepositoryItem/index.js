import './index.css'

const RepositoryItem = props => {
  const {languageDetails} = props
  const {avatarUrl, issuesCount, forksCount, starsCount, name} = languageDetails

  return (
    <li className="list-container">
      <div className="img-name-container">
        <img className="avatar" alt={name} src={avatarUrl} />
        <h1 className="name">{name}</h1>
      </div>
      <div className="history">
        <img
          className="star-image"
          alt="stars"
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
        />
        <p className="history-item">{starsCount}</p>
      </div>
      <div className="history">
        <img
          className="star-image"
          alt="forks"
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
        />
        <p className="history-item">{forksCount} forks</p>
      </div>
      <div className="history">
        <img
          className="star-image"
          alt="open issues"
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
        />
        <p className="history-item">{issuesCount} open issues</p>
      </div>
    </li>
  )
}

export default RepositoryItem
