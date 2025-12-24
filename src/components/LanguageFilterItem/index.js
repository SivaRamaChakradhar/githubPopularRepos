import './index.css'

const LanguageFilterItem = props => {
  const {languageName, updateLanguageId, isActive} = props
  const {id, language} = languageName

  const changeLanguageId = () => {
    updateLanguageId(id)
  }

  const activestyle = isActive ? 'active-style' : ''

  return (
    <li className="list-item">
      <button
        onClick={changeLanguageId}
        className={`btn ${activestyle}`}
        type="button"
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
