import { Button } from "@/components/ui/button";

interface TrialCardProps {
  title: string;
  description: string;
  doctorImage: string;
  doctorName: string;
  location: string;
  viewDetailsText?: string;
}

const TrialCard = ({ 
  title, 
  description, 
  doctorImage, 
  doctorName, 
  location,
  viewDetailsText = "View Details"
}: TrialCardProps) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated transition-all duration-300">
      <div className="flex items-start gap-4">
        <img
          src={doctorImage}
          alt={`Dr. ${doctorName}`}
          className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>
          <div className="text-xs text-muted-foreground mb-4">
            <p>{doctorName}</p>
            <p>{location}</p>
          </div>
          <Button 
            variant="default" 
            size="sm"
            className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
          >
            {viewDetailsText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrialCard;