import { Component } from "react";
import Newsitem from "./Newsitem";
import Loading from "./loading";
import Description from "./Description";

class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      loading: false,
      page: 1,
    };
  }
  async fetchNews(page) {
    try {
      this.setState({ loading: true });
      let url = `https://newsapi.org/v2/everything?q=apple&from=2025-09-18&to=2025-09-18&sortBy=popularity&apiKey=6a00d5f6c2e641aba900437b842121a5&page=${page}&pageSize=${this.props.pageSize}`;
      let res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      let data = await res.json();
      this.setState({
        articles: data.articles || [],
        page,
        loading: false,
      });
    } catch (err) {
      console.error("Failed to fetch news:", err);
      this.setState({ articles: [], loading: false });
    }
  }

  async componentDidMount() {
    this.fetchNews(this.state.page);
  }

  handlePrevButton = () => {
    if (this.state.page > 1) {
      this.fetchNews(this.state.page - 1);
    }
  };

  handleNextButton = () => {
    this.fetchNews(this.state.page + 1);
  };

  render() {
    return (
      <>
        <div className="container my-5">
          <h1 style={{ textAlign: "left" }}>
            <b>Top Headlines:</b>
          </h1>
          {this.state.loading && <Loading />}
          <div className="row">
            {this.state.articles.length > 0 ? (
              this.state.articles.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <Newsitem
                    title={element.title ? element.title.slice(0, 30) : "No Title"}
                    description={
                      element.description
                        ? element.description.slice(0, 88)
                        : "No description available"
                    }
                    imageUrl={element.urlToImage || "/news.jpeg"}
                    url={element.url}
                  />
                </div>
              ))
            ) : (
              !this.state.loading && <p>No news available.</p>
            )}
          </div>
        </div>

        <div
          className="d-flex justify-content-around"
          style={{ paddingBottom: "20px" }}
        >
          <button
            className="btn btn-dark btn-lg"
            disabled={this.state.page <= 1}
            onClick={this.handlePrevButton}
          >
            Previous
          </button>
          <button
            className="btn btn-dark btn-lg"
            onClick={this.handleNextButton}
          >
            Next
          </button>
        </div>
        <Description />
      </>
    );
  }
}

export default News;
