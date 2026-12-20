type LeadCardProps = {
    name:string;
    location:string;
};

const LeadCard = ({name,location}:LeadCardProps)=>{
    return <div>
        <h3>{name}</h3>
        <p>{location}</p>
    </div>

}

export default LeadCard;