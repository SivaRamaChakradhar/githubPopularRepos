import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class GithubPopularRepos extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    languagesList: [],
    activeId: languageFiltersData[0].id,
  }

  componentDidMount() {
    this.getPopularRepos()
  }

  getPopularRepos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {activeId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?language=${activeId}`
    try {
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        const updatedData = data.popular_repos.map(eachRepo => ({
          avatarUrl: eachRepo.avatar_url,
          forksCount: eachRepo.forks_count,
          id: eachRepo.id,
          name: eachRepo.name,
          issuesCount: eachRepo.issues_count,
          starsCount: eachRepo.stars_count,
        }))
        this.setState({
          languagesList: updatedData,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  updateLanguageId = id => {
    this.setState({activeId: id}, this.getPopularRepos)
  }

  renderFailurePage = () => (
    <div className="failure-container">
      <img
        className="failure-img"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1 className="failure-description">Something went wrong</h1>
    </div>
  )

  renderSuccessView = () => {
    const {languagesList} = this.state
    return (
      <ul className="api-container">
        {languagesList.map(eachLanguage => (
          <RepositoryItem
            key={eachLanguage.id}
            languageDetails={eachLanguage}
          />
        ))}
      </ul>
    )
  }

  renderView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailurePage()
      case apiStatusConstants.inProgress:
        return (
          <div className="load" data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
          </div>
        )
      default:
        return null
    }
  }

  render() {
    const {activeId} = this.state
    return (
      <div className="bg-container">
        <div className="home-container">
          <h1 className="heading">Popular</h1>
          <ul className="languages-container">
            {languageFiltersData.map(eachLanguage => (
              <LanguageFilterItem
                isActive={eachLanguage.id === activeId}
                key={eachLanguage.id}
                updateLanguageId={this.updateLanguageId}
                languageName={eachLanguage}
              />
            ))}
          </ul>
          {this.renderView()}
        </div>
      </div>
    )
  }
}

export default GithubPopularRepos
