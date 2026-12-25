import React from "react"
import { render } from "@testing-library/react"
import IndexPage from "../index"
import { PageProps } from "gatsby"

const mockPageProps: PageProps = {
  path: "/",
  uri: "/",
  location: {
    pathname: "/",
    search: "",
    hash: "",
    state: {},
    key: "initial",
    action: "PUSH",
    ancestorOrigins: {} as any,
    assign: jest.fn(),
    reload: jest.fn(),
    replace: jest.fn(),
    origin: "",
    hostname: "",
    href: "",
    port: "",
    protocol: "",
    host: "",
  } as any,
  params: {},
  data: {},
  pageContext: {},
  serverData: {},
  pageResources: {} as any,
  children: undefined,
}

describe("IndexPage", () => {
  it("renders without crashing", () => {
    const { getByText } = render(<IndexPage {...mockPageProps} />)
    expect(getByText(/Hello, I'm Bruno./i)).toBeInTheDocument()
  })

  it("renders the experience section", () => {
    const { getByRole } = render(<IndexPage {...mockPageProps} />)
    expect(getByRole("heading", { name: /Experience/i })).toBeInTheDocument()
  })

  it("renders Pines & Bits as the first pinned full-width project", () => {
    const { container, getByLabelText, getByTitle } = render(<IndexPage {...mockPageProps} />)
    const articles = container.querySelectorAll("#projects article")
    expect(articles.length).toBeGreaterThan(0)
    const firstArticle = articles[0]
    expect(firstArticle).toHaveClass("md:col-span-2")
    expect(firstArticle).toContainElement(getByLabelText(/Pinned project/i))
    const link = getByTitle("Pines & Bits")
    expect(link).toHaveAttribute("href", "https://pinesandbits.github.io/")
    expect(firstArticle).toContainElement(link)
  })

  it("shows the proper description for Game Studio Fidelity Program without duplicating Bible reading text", () => {
    const { getAllByText, getByTitle } = render(<IndexPage {...mockPageProps} />)
    expect(getAllByText(/study\/research compilation of my Bible reading/i)).toHaveLength(1)
    const fidelityCard = getByTitle("Game Studio Fidelity Program").closest("article")
    expect(fidelityCard).toHaveTextContent(/smart discounts based on games users already own/i)
  })
})
