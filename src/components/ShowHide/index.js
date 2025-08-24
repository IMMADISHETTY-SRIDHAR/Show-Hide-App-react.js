// Write your code here
import {Component} from 'react'
import './index.css'

class ShowHide extends Component {
  state = {firstName: false, lastName: false}
  onClickFirstName = () => {
    this.setState(prevState => ({firstName: !prevState.firstName}))
  }
  onClickLastName = () => {
    this.setState(prevState => ({lastName: !prevState.lastName}))
  }

  render() {
    const {firstName, lastName} = this.state
    return (
      <div className="App-Container">
        <h1 className="heading">Show/Hide</h1>
        <div className="Container">
          <div className="name-container">
            <button
              className="firstNameButton"
              type="button"
              onClick={this.onClickFirstName}
            >
              Show/Hide FirstName
            </button>
            {firstName && <p className="name">Joe</p>}
          </div>

          <div className="name-container">
            <button
              className="lastNameButton"
              type="button"
              onClick={this.onClickLastName}
            >
              Show/Hide LastName
            </button>
            {lastName && <p className="name">Jonas</p>}
          </div>
        </div>
      </div>
    )
  }
}
export default ShowHide
