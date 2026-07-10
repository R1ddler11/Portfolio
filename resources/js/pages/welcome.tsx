import PortfolioApp from '@/PortfolioApp';

export default function Welcome({ portfolioContent = {} }) {
    return <PortfolioApp content={portfolioContent} />;
}
