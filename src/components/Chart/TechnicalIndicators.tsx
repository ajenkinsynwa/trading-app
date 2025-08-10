import React from 'react';

interface TechnicalIndicatorsProps {
    priceData: Array<{ date: string; close: number }>;
}

const TechnicalIndicators: React.FC<TechnicalIndicatorsProps> = ({ priceData }) => {
    const calculateSMA = (data: number[], period: number) => {
        const sma: number[] = [];
        for (let i = 0; i <= data.length - period; i++) {
            const slice = data.slice(i, i + period);
            const avg = slice.reduce((acc, val) => acc + val, 0) / period;
            sma.push(avg);
        }
        return sma;
    };

    const closePrices = priceData.map(data => data.close);
    const sma10 = calculateSMA(closePrices, 10);
    const sma50 = calculateSMA(closePrices, 50);

    return (
        <div>
            <h3>Technical Indicators</h3>
            <div>
                <h4>10-Day SMA</h4>
                <pre>{JSON.stringify(sma10, null, 2)}</pre>
            </div>
            <div>
                <h4>50-Day SMA</h4>
                <pre>{JSON.stringify(sma50, null, 2)}</pre>
            </div>
        </div>
    );
};

export default TechnicalIndicators;