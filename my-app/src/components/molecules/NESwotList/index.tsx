import React from 'react';

interface SwotItem {
    title: string;
    items: string[];
}

interface NESwotListProps {
    data: SwotItem[];
}

const NESwotList: React.FC<NESwotListProps> = ({ data }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-8 px-6 text-[#007F9F]">
            {data.map((swot, idx) => (
                <div key={swot.title + idx} className="bg-transparent rounded-xl">
                    <h2 className="text-center font-bold text-2xl mb-6">{swot.title}</h2>
                    <ul className="list-disc pl-6 space-y-6 text-base">
                        {swot.items.map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default NESwotList;