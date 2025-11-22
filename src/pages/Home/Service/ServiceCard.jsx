import React from "react";

function ServiceCard({ service }) {
    const {icon:  Icon, title, description } = service
    console.log(service)
    return (
        <div className="hover:scale-105 transform transition-transform duration-300
 card bg-base-100 hover:bg-amber-300 shadow-md hover:shadow-lg transition p-6 rounded-2xl text-center">
            <div className="flex justify-center mb-4 text-primary text-4xl">
                <Icon />

            </div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    );
}

export default ServiceCard;
