import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useNavigate } from "react-router-dom";
import { useContent } from "@/lib/ContentContext";
import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { content, updateContent } = useContent();
  const [heroData, setHeroData] = useState(content.hero);
  const [problemData, setProblemData] = useState(content.problem);
  const [whatIsMitraData, setWhatIsMitraData] = useState(content.whatIsMitra);
  const [servicesData, setServicesData] = useState(content.services);
  const [benefitsData, setBenefitsData] = useState(content.benefits);
  const [revenueShareData, setRevenueShareData] = useState(content.revenueShare);
  const [pricingData, setPricingData] = useState(content.pricing);
  const [howItWorksData, setHowItWorksData] = useState(content.howItWorks);
  const [testimonialsData, setTestimonialsData] = useState(content.testimonials);
  const [ctaData, setCtaData] = useState(content.cta);

  const handleLogout = () => {
    navigate("/login");
  };

  const handleSave = (section: string, data: any) => {
    updateContent(section as keyof typeof content, data);
    alert(`${section} content updated successfully!`);
  };

  const handleHeroFeatureChange = (index: number, value: string) => {
    const newFeatures = [...heroData.features];
    newFeatures[index] = value;
    setHeroData({ ...heroData, features: newFeatures });
  };

  const handleProblemCardChange = (index: number, field: 'title' | 'description', value: string) => {
    const newCards = [...problemData.cards];
    newCards[index] = { ...newCards[index], [field]: value };
    setProblemData({ ...problemData, cards: newCards });
  };

  const handleAddProblemCard = () => {
    const newCards = [...problemData.cards, { title: '', description: '' }];
    setProblemData({ ...problemData, cards: newCards });
  };

  const handleDeleteProblemCard = (index: number) => {
    if (problemData.cards.length > 1) {
      const newCards = problemData.cards.filter((_, i) => i !== index);
      setProblemData({ ...problemData, cards: newCards });
    }
  };

  const handleMoveProblemCard = (index: number, direction: 'up' | 'down') => {
    const newCards = [...problemData.cards];
    if (direction === 'up' && index > 0) {
      [newCards[index], newCards[index - 1]] = [newCards[index - 1], newCards[index]];
    } else if (direction === 'down' && index < newCards.length - 1) {
      [newCards[index], newCards[index + 1]] = [newCards[index + 1], newCards[index]];
    }
    setProblemData({ ...problemData, cards: newCards });
  };

  const handleWhatIsMitraFeatureChange = (index: number, field: 'title' | 'description', value: string) => {
    const newFeatures = [...whatIsMitraData.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setWhatIsMitraData({ ...whatIsMitraData, features: newFeatures });
  };

  const handleAddWhatIsMitraFeature = () => {
    const newFeatures = [...whatIsMitraData.features, { title: '', description: '' }];
    setWhatIsMitraData({ ...whatIsMitraData, features: newFeatures });
  };

  const handleDeleteWhatIsMitraFeature = (index: number) => {
    if (whatIsMitraData.features.length > 1) {
      const newFeatures = whatIsMitraData.features.filter((_, i) => i !== index);
      setWhatIsMitraData({ ...whatIsMitraData, features: newFeatures });
    }
  };

  const handleMoveWhatIsMitraFeature = (index: number, direction: 'up' | 'down') => {
    const newFeatures = [...whatIsMitraData.features];
    if (direction === 'up' && index > 0) {
      [newFeatures[index], newFeatures[index - 1]] = [newFeatures[index - 1], newFeatures[index]];
    } else if (direction === 'down' && index < newFeatures.length - 1) {
      [newFeatures[index], newFeatures[index + 1]] = [newFeatures[index + 1], newFeatures[index]];
    }
    setWhatIsMitraData({ ...whatIsMitraData, features: newFeatures });
  };

  const handleServiceChange = (index: number, field: 'title' | 'description', value: string) => {
    const newServices = [...servicesData.services];
    newServices[index] = { ...newServices[index], [field]: value };
    setServicesData({ ...servicesData, services: newServices });
  };

  const handleAddService = () => {
    const newServices = [...servicesData.services, { title: '', description: '', popular: false }];
    setServicesData({ ...servicesData, services: newServices });
  };

  const handleDeleteService = (index: number) => {
    if (servicesData.services.length > 1) {
      const newServices = servicesData.services.filter((_, i) => i !== index);
      setServicesData({ ...servicesData, services: newServices });
    }
  };

  const handleMoveService = (index: number, direction: 'up' | 'down') => {
    const newServices = [...servicesData.services];
    if (direction === 'up' && index > 0) {
      [newServices[index], newServices[index - 1]] = [newServices[index - 1], newServices[index]];
    } else if (direction === 'down' && index < newServices.length - 1) {
      [newServices[index], newServices[index + 1]] = [newServices[index + 1], newServices[index]];
    }
    setServicesData({ ...servicesData, services: newServices });
  };

  const handleToggleServicePopular = (index: number) => {
    const newServices = [...servicesData.services];
    newServices[index] = { ...newServices[index], popular: !newServices[index].popular };
    setServicesData({ ...servicesData, services: newServices });
  };

  const handleBenefitsChange = (index: number, field: 'title' | 'description', value: string) => {
    const newBenefits = [...benefitsData.benefits];
    newBenefits[index] = { ...newBenefits[index], [field]: value };
    setBenefitsData({ ...benefitsData, benefits: newBenefits });
  };

  const handleAddBenefit = () => {
    const newBenefits = [...benefitsData.benefits, { title: '', description: '' }];
    setBenefitsData({ ...benefitsData, benefits: newBenefits });
  };

  const handleDeleteBenefit = (index: number) => {
    if (benefitsData.benefits.length > 1) {
      const newBenefits = benefitsData.benefits.filter((_, i) => i !== index);
      setBenefitsData({ ...benefitsData, benefits: newBenefits });
    }
  };

  const handleMoveBenefit = (index: number, direction: 'up' | 'down') => {
    const newBenefits = [...benefitsData.benefits];
    if (direction === 'up' && index > 0) {
      [newBenefits[index], newBenefits[index - 1]] = [newBenefits[index - 1], newBenefits[index]];
    } else if (direction === 'down' && index < newBenefits.length - 1) {
      [newBenefits[index], newBenefits[index + 1]] = [newBenefits[index + 1], newBenefits[index]];
    }
    setBenefitsData({ ...benefitsData, benefits: newBenefits });
  };

  const handleRevenueShareChange = (field: 'title' | 'subtitle' | 'description', value: string) => {
    setRevenueShareData({ ...revenueShareData, [field]: value });
  };

  const handleRevenueShareFeatureChange = (index: number, value: string) => {
    const newFeatures = [...revenueShareData.features];
    newFeatures[index] = value;
    setRevenueShareData({ ...revenueShareData, features: newFeatures });
  };

  const handleAddRevenueShareFeature = () => {
    const newFeatures = [...revenueShareData.features, ''];
    setRevenueShareData({ ...revenueShareData, features: newFeatures });
  };

  const handleDeleteRevenueShareFeature = (index: number) => {
    if (revenueShareData.features.length > 1) {
      const newFeatures = revenueShareData.features.filter((_, i) => i !== index);
      setRevenueShareData({ ...revenueShareData, features: newFeatures });
    }
  };

  const handleMoveRevenueShareFeature = (index: number, direction: 'up' | 'down') => {
    const newFeatures = [...revenueShareData.features];
    if (direction === 'up' && index > 0) {
      [newFeatures[index], newFeatures[index - 1]] = [newFeatures[index - 1], newFeatures[index]];
    } else if (direction === 'down' && index < newFeatures.length - 1) {
      [newFeatures[index], newFeatures[index + 1]] = [newFeatures[index + 1], newFeatures[index]];
    }
    setRevenueShareData({ ...revenueShareData, features: newFeatures });
  };

  const handlePricingChange = (field: 'title' | 'subtitle', value: string) => {
    setPricingData({ ...pricingData, [field]: value });
  };

  const handlePricingPlanChange = (index: number, field: 'name' | 'price' | 'period' | 'description', value: string) => {
    const newPlans = [...pricingData.plans];
    newPlans[index] = { ...newPlans[index], [field]: value };
    setPricingData({ ...pricingData, plans: newPlans });
  };

  const handlePricingPlanFeatureChange = (planIndex: number, featureIndex: number, value: string) => {
    const newPlans = [...pricingData.plans];
    const newFeatures = [...newPlans[planIndex].features];
    newFeatures[featureIndex] = value;
    newPlans[planIndex] = { ...newPlans[planIndex], features: newFeatures };
    setPricingData({ ...pricingData, plans: newPlans });
  };

  const handleAddPricingPlanFeature = (planIndex: number) => {
    const newPlans = [...pricingData.plans];
    const newFeatures = [...newPlans[planIndex].features, ''];
    newPlans[planIndex] = { ...newPlans[planIndex], features: newFeatures };
    setPricingData({ ...pricingData, plans: newPlans });
  };

  const handleDeletePricingPlanFeature = (planIndex: number, featureIndex: number) => {
    const newPlans = [...pricingData.plans];
    if (newPlans[planIndex].features.length > 1) {
      const newFeatures = newPlans[planIndex].features.filter((_, i) => i !== featureIndex);
      newPlans[planIndex] = { ...newPlans[planIndex], features: newFeatures };
      setPricingData({ ...pricingData, plans: newPlans });
    }
  };

  const handleMovePricingPlanFeature = (planIndex: number, featureIndex: number, direction: 'up' | 'down') => {
    const newPlans = [...pricingData.plans];
    const newFeatures = [...newPlans[planIndex].features];
    if (direction === 'up' && featureIndex > 0) {
      [newFeatures[featureIndex], newFeatures[featureIndex - 1]] = [newFeatures[featureIndex - 1], newFeatures[featureIndex]];
    } else if (direction === 'down' && featureIndex < newFeatures.length - 1) {
      [newFeatures[featureIndex], newFeatures[featureIndex + 1]] = [newFeatures[featureIndex + 1], newFeatures[featureIndex]];
    }
    newPlans[planIndex] = { ...newPlans[planIndex], features: newFeatures };
    setPricingData({ ...pricingData, plans: newPlans });
  };

  const handleHowItWorksChange = (field: 'title' | 'subtitle', value: string) => {
    setHowItWorksData({ ...howItWorksData, [field]: value });
  };

  const handleHowItWorksStepChange = (index: number, field: 'title' | 'description', value: string) => {
    const newSteps = [...howItWorksData.steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setHowItWorksData({ ...howItWorksData, steps: newSteps });
  };

  const handleAddHowItWorksStep = () => {
    const newSteps = [...howItWorksData.steps, { title: '', description: '' }];
    setHowItWorksData({ ...howItWorksData, steps: newSteps });
  };

  const handleDeleteHowItWorksStep = (index: number) => {
    if (howItWorksData.steps.length > 1) {
      const newSteps = howItWorksData.steps.filter((_, i) => i !== index);
      setHowItWorksData({ ...howItWorksData, steps: newSteps });
    }
  };

  const handleMoveHowItWorksStep = (index: number, direction: 'up' | 'down') => {
    const newSteps = [...howItWorksData.steps];
    if (direction === 'up' && index > 0) {
      [newSteps[index], newSteps[index - 1]] = [newSteps[index - 1], newSteps[index]];
    } else if (direction === 'down' && index < newSteps.length - 1) {
      [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
    }
    setHowItWorksData({ ...howItWorksData, steps: newSteps });
  };

  const handleTestimonialsChange = (field: 'title' | 'subtitle', value: string) => {
    setTestimonialsData({ ...testimonialsData, [field]: value });
  };

  const handleTestimonialChange = (index: number, field: 'name' | 'role' | 'company' | 'content', value: string) => {
    const newTestimonials = [...testimonialsData.testimonials];
    newTestimonials[index] = { ...newTestimonials[index], [field]: value };
    setTestimonialsData({ ...testimonialsData, testimonials: newTestimonials });
  };

  const handleAddTestimonial = () => {
    const newTestimonials = [...testimonialsData.testimonials, { name: '', role: '', company: '', content: '' }];
    setTestimonialsData({ ...testimonialsData, testimonials: newTestimonials });
  };

  const handleDeleteTestimonial = (index: number) => {
    if (testimonialsData.testimonials.length > 1) {
      const newTestimonials = testimonialsData.testimonials.filter((_, i) => i !== index);
      setTestimonialsData({ ...testimonialsData, testimonials: newTestimonials });
    }
  };

  const handleMoveTestimonial = (index: number, direction: 'up' | 'down') => {
    const newTestimonials = [...testimonialsData.testimonials];
    if (direction === 'up' && index > 0) {
      [newTestimonials[index], newTestimonials[index - 1]] = [newTestimonials[index - 1], newTestimonials[index]];
    } else if (direction === 'down' && index < newTestimonials.length - 1) {
      [newTestimonials[index], newTestimonials[index + 1]] = [newTestimonials[index + 1], newTestimonials[index]];
    }
    setTestimonialsData({ ...testimonialsData, testimonials: newTestimonials });
  };

  const handleCTAChange = (field: 'title' | 'subtitle', value: string) => {
    setCtaData({ ...ctaData, [field]: value });
  };

  const handleCTAButtonChange = (index: number, field: 'text' | 'url', value: string) => {
    const newButtons = [...ctaData.buttons];
    newButtons[index] = { ...newButtons[index], [field]: value };
    setCtaData({ ...ctaData, buttons: newButtons });
  };

  const handleAddCTAButton = () => {
    const newButtons = [...ctaData.buttons, { text: '', url: '' }];
    setCtaData({ ...ctaData, buttons: newButtons });
  };

  const handleDeleteCTAButton = (index: number) => {
    if (ctaData.buttons.length > 1) {
      const newButtons = ctaData.buttons.filter((_, i) => i !== index);
      setCtaData({ ...ctaData, buttons: newButtons });
    }
  };

  const handleMoveCTAButton = (index: number, direction: 'up' | 'down') => {
    const newButtons = [...ctaData.buttons];
    if (direction === 'up' && index > 0) {
      [newButtons[index], newButtons[index - 1]] = [newButtons[index - 1], newButtons[index]];
    } else if (direction === 'down' && index < newButtons.length - 1) {
      [newButtons[index], newButtons[index + 1]] = [newButtons[index + 1], newButtons[index]];
    }
    setCtaData({ ...ctaData, buttons: newButtons });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
        </div>

        {/* Content Editor */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Edit Website Content</CardTitle>
            <CardDescription>Modify the content displayed on different sections of the homepage</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="hero" className="w-full">
              <TabsList className="grid w-full grid-cols-5 lg:grid-cols-10">
                <TabsTrigger value="hero" className="text-xs">Hero</TabsTrigger>
                <TabsTrigger value="problem" className="text-xs">Problem</TabsTrigger>
                <TabsTrigger value="whatismitra" className="text-xs">Mitra</TabsTrigger>
                <TabsTrigger value="services" className="text-xs">Services</TabsTrigger>
                <TabsTrigger value="benefits" className="text-xs">Benefits</TabsTrigger>
                <TabsTrigger value="revenueshare" className="text-xs">Revenue</TabsTrigger>
                <TabsTrigger value="pricing" className="text-xs">Pricing</TabsTrigger>
                <TabsTrigger value="howitworks" className="text-xs">How It Works</TabsTrigger>
                <TabsTrigger value="testimonials" className="text-xs">Testimonials</TabsTrigger>
                <TabsTrigger value="cta" className="text-xs">CTA</TabsTrigger>
              </TabsList>

              <TabsContent value="hero" className="space-y-4">
                <div>
                  <Label htmlFor="hero-badge">Badge Text</Label>
                  <Input
                    id="hero-badge"
                    value={heroData.badge}
                    onChange={(e) => setHeroData({ ...heroData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="hero-title">Title</Label>
                  <Input
                    id="hero-title"
                    value={heroData.title}
                    onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="hero-description">Description</Label>
                  <Textarea
                    id="hero-description"
                    value={heroData.description}
                    onChange={(e) => setHeroData({ ...heroData, description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hero-button1">Button 1 Text</Label>
                    <Input
                      id="hero-button1"
                      value={heroData.button1}
                      onChange={(e) => setHeroData({ ...heroData, button1: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-button2">Button 2 Text</Label>
                    <Input
                      id="hero-button2"
                      value={heroData.button2}
                      onChange={(e) => setHeroData({ ...heroData, button2: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <Label>Features</Label>
                  {heroData.features.map((feature, index) => (
                    <Input
                      key={index}
                      value={feature}
                      onChange={(e) => handleHeroFeatureChange(index, e.target.value)}
                      className="mb-2"
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="hero-stats-number">Stats Number</Label>
                    <Input
                      id="hero-stats-number"
                      value={heroData.stats.number}
                      onChange={(e) => setHeroData({
                        ...heroData,
                        stats: { ...heroData.stats, number: e.target.value }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-stats-label">Stats Label</Label>
                    <Input
                      id="hero-stats-label"
                      value={heroData.stats.label}
                      onChange={(e) => setHeroData({
                        ...heroData,
                        stats: { ...heroData.stats, label: e.target.value }
                      })}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="hero-rating">Rating</Label>
                  <Input
                    id="hero-rating"
                    value={heroData.rating}
                    onChange={(e) => setHeroData({ ...heroData, rating: e.target.value })}
                  />
                </div>
                <Button onClick={() => handleSave('hero', heroData)}>Save Hero Changes</Button>
              </TabsContent>

              <TabsContent value="problem" className="space-y-4">
                <div>
                  <Label htmlFor="problem-title">Title</Label>
                  <Input
                    id="problem-title"
                    value={problemData.title}
                    onChange={(e) => setProblemData({ ...problemData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="problem-subtitle">Subtitle</Label>
                  <Textarea
                    id="problem-subtitle"
                    value={problemData.subtitle}
                    onChange={(e) => setProblemData({ ...problemData, subtitle: e.target.value })}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label>Problem Cards</Label>
                    <Button onClick={handleAddProblemCard} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Card
                    </Button>
                  </div>
                  {problemData.cards.map((card, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Card {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveProblemCard(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveProblemCard(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === problemData.cards.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteProblemCard(index)}
                            size="sm"
                            variant="ghost"
                            disabled={problemData.cards.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Card Title"
                        value={card.title}
                        onChange={(e) => handleProblemCardChange(index, 'title', e.target.value)}
                      />
                      <Textarea
                        placeholder="Card Description"
                        value={card.description}
                        onChange={(e) => handleProblemCardChange(index, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('problem', problemData)}>Save Problem Changes</Button>
              </TabsContent>

              <TabsContent value="whatismitra" className="space-y-4">
                <div>
                  <Label htmlFor="whatismitra-badge">Badge</Label>
                  <Input
                    id="whatismitra-badge"
                    value={whatIsMitraData.badge}
                    onChange={(e) => setWhatIsMitraData({ ...whatIsMitraData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="whatismitra-title">Title</Label>
                  <Input
                    id="whatismitra-title"
                    value={whatIsMitraData.title}
                    onChange={(e) => setWhatIsMitraData({ ...whatIsMitraData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="whatismitra-desc1">Description 1</Label>
                  <Textarea
                    id="whatismitra-desc1"
                    value={whatIsMitraData.description1}
                    onChange={(e) => setWhatIsMitraData({ ...whatIsMitraData, description1: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="whatismitra-desc2">Description 2</Label>
                  <Textarea
                    id="whatismitra-desc2"
                    value={whatIsMitraData.description2}
                    onChange={(e) => setWhatIsMitraData({ ...whatIsMitraData, description2: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Features</Label>
                  {whatIsMitraData.features.map((feature, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Feature {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveWhatIsMitraFeature(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveWhatIsMitraFeature(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === whatIsMitraData.features.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteWhatIsMitraFeature(index)}
                            size="sm"
                            variant="ghost"
                            disabled={whatIsMitraData.features.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Feature Title"
                        value={feature.title}
                        onChange={(e) => handleWhatIsMitraFeatureChange(index, 'title', e.target.value)}
                      />
                      <Textarea
                        placeholder="Feature Description"
                        value={feature.description}
                        onChange={(e) => handleWhatIsMitraFeatureChange(index, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                  <Button onClick={handleAddWhatIsMitraFeature} size="sm" variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Feature
                  </Button>
                </div>
                <Button onClick={() => handleSave('whatIsMitra', whatIsMitraData)}>Save What is Mitra Changes</Button>
              </TabsContent>

              <TabsContent value="services" className="space-y-4">
                <div>
                  <Label htmlFor="services-badge">Badge</Label>
                  <Input
                    id="services-badge"
                    value={servicesData.badge}
                    onChange={(e) => setServicesData({ ...servicesData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="services-title">Title</Label>
                  <Input
                    id="services-title"
                    value={servicesData.title}
                    onChange={(e) => setServicesData({ ...servicesData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Services</Label>
                  {servicesData.services.map((service, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Service {index + 1}</span>
                        <div className="flex gap-1 items-center">
                          <div className="flex items-center gap-2 mr-2">
                            <Label htmlFor={`popular-${index}`} className="text-xs">Popular</Label>
                            <Switch
                              id={`popular-${index}`}
                              checked={service.popular}
                              onCheckedChange={() => handleToggleServicePopular(index)}
                            />
                          </div>
                          <Button
                            onClick={() => handleMoveService(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveService(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === servicesData.services.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteService(index)}
                            size="sm"
                            variant="ghost"
                            disabled={servicesData.services.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Service Title"
                        value={service.title}
                        onChange={(e) => handleServiceChange(index, 'title', e.target.value)}
                      />
                      <Textarea
                        placeholder="Service Description"
                        value={service.description}
                        onChange={(e) => handleServiceChange(index, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                  <Button onClick={handleAddService} size="sm" variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                  </Button>
                </div>
                <Button onClick={() => handleSave('services', servicesData)}>Save Services Changes</Button>
              </TabsContent>

              <TabsContent value="benefits" className="space-y-4">
                <div>
                  <Label htmlFor="benefits-badge">Badge</Label>
                  <Input
                    id="benefits-badge"
                    value={benefitsData.badge}
                    onChange={(e) => setBenefitsData({ ...benefitsData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="benefits-title">Title</Label>
                  <Input
                    id="benefits-title"
                    value={benefitsData.title}
                    onChange={(e) => setBenefitsData({ ...benefitsData, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Benefits</Label>
                  {benefitsData.benefits.map((benefit, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Benefit {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveBenefit(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveBenefit(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === benefitsData.benefits.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteBenefit(index)}
                            size="sm"
                            variant="ghost"
                            disabled={benefitsData.benefits.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Benefit Title"
                        value={benefit.title}
                        onChange={(e) => handleBenefitsChange(index, 'title', e.target.value)}
                      />
                      <Textarea
                        placeholder="Benefit Description"
                        value={benefit.description}
                        onChange={(e) => handleBenefitsChange(index, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                  <Button onClick={handleAddBenefit} size="sm" variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Benefit
                  </Button>
                </div>
                <Button onClick={() => handleSave('benefits', benefitsData)}>Save Benefits Changes</Button>
              </TabsContent>

              <TabsContent value="revenueshare" className="space-y-4">
                <div>
                  <Label htmlFor="revenueshare-badge">Badge</Label>
                  <Input
                    id="revenueshare-badge"
                    value={revenueShareData.badge}
                    onChange={(e) => setRevenueShareData({ ...revenueShareData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="revenueshare-title">Title</Label>
                  <Input
                    id="revenueshare-title"
                    value={revenueShareData.title}
                    onChange={(e) => handleRevenueShareChange('title', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="revenueshare-subtitle">Subtitle</Label>
                  <Textarea
                    id="revenueshare-subtitle"
                    value={revenueShareData.subtitle}
                    onChange={(e) => handleRevenueShareChange('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="revenueshare-description">Description</Label>
                  <Textarea
                    id="revenueshare-description"
                    value={revenueShareData.description}
                    onChange={(e) => handleRevenueShareChange('description', e.target.value)}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label>Features</Label>
                    <Button onClick={handleAddRevenueShareFeature} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Feature
                    </Button>
                  </div>
                  {revenueShareData.features.map((feature, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Feature {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveRevenueShareFeature(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveRevenueShareFeature(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === revenueShareData.features.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteRevenueShareFeature(index)}
                            size="sm"
                            variant="ghost"
                            disabled={revenueShareData.features.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Textarea
                        placeholder="Feature Description"
                        value={feature}
                        onChange={(e) => handleRevenueShareFeatureChange(index, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('revenueShare', revenueShareData)}>Save Revenue Share Changes</Button>
              </TabsContent>

              <TabsContent value="pricing" className="space-y-4">
                <div>
                  <Label htmlFor="pricing-badge">Badge</Label>
                  <Input
                    id="pricing-badge"
                    value={pricingData.badge}
                    onChange={(e) => setPricingData({ ...pricingData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="pricing-title">Title</Label>
                  <Input
                    id="pricing-title"
                    value={pricingData.title}
                    onChange={(e) => handlePricingChange('title', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="pricing-subtitle">Subtitle</Label>
                  <Textarea
                    id="pricing-subtitle"
                    value={pricingData.subtitle}
                    onChange={(e) => handlePricingChange('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <Label>Pricing Plans</Label>
                  {pricingData.plans.map((plan, planIndex) => (
                    <div key={planIndex} className="space-y-2 mb-6 p-4 border rounded">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Plan {planIndex + 1}</span>
                      </div>
                      <Input
                        placeholder="Plan Name"
                        value={plan.name}
                        onChange={(e) => handlePricingPlanChange(planIndex, 'name', e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="Price"
                          value={plan.price}
                          onChange={(e) => handlePricingPlanChange(planIndex, 'price', e.target.value)}
                        />
                        <Input
                          placeholder="Period (e.g., /month)"
                          value={plan.period}
                          onChange={(e) => handlePricingPlanChange(planIndex, 'period', e.target.value)}
                        />
                      </div>
                      <Textarea
                        placeholder="Plan Description"
                        value={plan.description}
                        onChange={(e) => handlePricingPlanChange(planIndex, 'description', e.target.value)}
                      />
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <Label className="text-sm">Features</Label>
                          <Button onClick={() => handleAddPricingPlanFeature(planIndex)} size="sm" variant="outline">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Feature
                          </Button>
                        </div>
                        {plan.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="space-y-2 mb-2 p-2 border rounded relative">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-medium">Feature {featureIndex + 1}</span>
                              <div className="flex gap-1">
                                <Button
                                  onClick={() => handleMovePricingPlanFeature(planIndex, featureIndex, 'up')}
                                  size="sm"
                                  variant="ghost"
                                  disabled={featureIndex === 0}
                                >
                                  <ArrowUp className="w-3 h-3" />
                                </Button>
                                <Button
                                  onClick={() => handleMovePricingPlanFeature(planIndex, featureIndex, 'down')}
                                  size="sm"
                                  variant="ghost"
                                  disabled={featureIndex === plan.features.length - 1}
                                >
                                  <ArrowDown className="w-3 h-3" />
                                </Button>
                                <Button
                                  onClick={() => handleDeletePricingPlanFeature(planIndex, featureIndex)}
                                  size="sm"
                                  variant="ghost"
                                  disabled={plan.features.length <= 1}
                                >
                                  <Trash2 className="w-3 h-3 text-red-500" />
                                </Button>
                              </div>
                            </div>
                            <Input
                              placeholder="Feature"
                              value={feature}
                              onChange={(e) => handlePricingPlanFeatureChange(planIndex, featureIndex, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('pricing', pricingData)}>Save Pricing Changes</Button>
              </TabsContent>

              <TabsContent value="howitworks" className="space-y-4">
                <div>
                  <Label htmlFor="howitworks-badge">Badge</Label>
                  <Input
                    id="howitworks-badge"
                    value={howItWorksData.badge}
                    onChange={(e) => setHowItWorksData({ ...howItWorksData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="howitworks-title">Title</Label>
                  <Input
                    id="howitworks-title"
                    value={howItWorksData.title}
                    onChange={(e) => handleHowItWorksChange('title', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="howitworks-subtitle">Subtitle</Label>
                  <Textarea
                    id="howitworks-subtitle"
                    value={howItWorksData.subtitle}
                    onChange={(e) => handleHowItWorksChange('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label>Steps</Label>
                    <Button onClick={handleAddHowItWorksStep} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Step
                    </Button>
                  </div>
                  {howItWorksData.steps.map((step, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Step {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveHowItWorksStep(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveHowItWorksStep(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === howItWorksData.steps.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteHowItWorksStep(index)}
                            size="sm"
                            variant="ghost"
                            disabled={howItWorksData.steps.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Step Title"
                        value={step.title}
                        onChange={(e) => handleHowItWorksStepChange(index, 'title', e.target.value)}
                      />
                      <Textarea
                        placeholder="Step Description"
                        value={step.description}
                        onChange={(e) => handleHowItWorksStepChange(index, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('howItWorks', howItWorksData)}>Save How It Works Changes</Button>
              </TabsContent>

              <TabsContent value="testimonials" className="space-y-4">
                <div>
                  <Label htmlFor="testimonials-badge">Badge</Label>
                  <Input
                    id="testimonials-badge"
                    value={testimonialsData.badge}
                    onChange={(e) => setTestimonialsData({ ...testimonialsData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="testimonials-title">Title</Label>
                  <Input
                    id="testimonials-title"
                    value={testimonialsData.title}
                    onChange={(e) => handleTestimonialsChange('title', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="testimonials-subtitle">Subtitle</Label>
                  <Textarea
                    id="testimonials-subtitle"
                    value={testimonialsData.subtitle}
                    onChange={(e) => handleTestimonialsChange('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label>Testimonials</Label>
                    <Button onClick={handleAddTestimonial} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Testimonial
                    </Button>
                  </div>
                  {testimonialsData.testimonials.map((testimonial, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Testimonial {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveTestimonial(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveTestimonial(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === testimonialsData.testimonials.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteTestimonial(index)}
                            size="sm"
                            variant="ghost"
                            disabled={testimonialsData.testimonials.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Name"
                        value={testimonial.name}
                        onChange={(e) => handleTestimonialChange(index, 'name', e.target.value)}
                      />
                      <Input
                        placeholder="Role"
                        value={testimonial.role}
                        onChange={(e) => handleTestimonialChange(index, 'role', e.target.value)}
                      />
                      <Input
                        placeholder="Company"
                        value={testimonial.company}
                        onChange={(e) => handleTestimonialChange(index, 'company', e.target.value)}
                      />
                      <Textarea
                        placeholder="Testimonial Content"
                        value={testimonial.content}
                        onChange={(e) => handleTestimonialChange(index, 'content', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('testimonials', testimonialsData)}>Save Testimonials Changes</Button>
              </TabsContent>

              <TabsContent value="cta" className="space-y-4">
                <div>
                  <Label htmlFor="cta-badge">Badge</Label>
                  <Input
                    id="cta-badge"
                    value={ctaData.badge}
                    onChange={(e) => setCtaData({ ...ctaData, badge: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="cta-title">Title</Label>
                  <Input
                    id="cta-title"
                    value={ctaData.title}
                    onChange={(e) => handleCTAChange('title', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="cta-subtitle">Subtitle</Label>
                  <Textarea
                    id="cta-subtitle"
                    value={ctaData.subtitle}
                    onChange={(e) => handleCTAChange('subtitle', e.target.value)}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <Label>Buttons</Label>
                    <Button onClick={handleAddCTAButton} size="sm" variant="outline">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Button
                    </Button>
                  </div>
                  {ctaData.buttons.map((button, index) => (
                    <div key={index} className="space-y-2 mb-4 p-4 border rounded relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Button {index + 1}</span>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => handleMoveCTAButton(index, 'up')}
                            size="sm"
                            variant="ghost"
                            disabled={index === 0}
                          >
                            <ArrowUp className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleMoveCTAButton(index, 'down')}
                            size="sm"
                            variant="ghost"
                            disabled={index === ctaData.buttons.length - 1}
                          >
                            <ArrowDown className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteCTAButton(index)}
                            size="sm"
                            variant="ghost"
                            disabled={ctaData.buttons.length <= 1}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <Input
                        placeholder="Button Text"
                        value={button.text}
                        onChange={(e) => handleCTAButtonChange(index, 'text', e.target.value)}
                      />
                      <Input
                        placeholder="Button URL"
                        value={button.url}
                        onChange={(e) => handleCTAButtonChange(index, 'url', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
                <Button onClick={() => handleSave('cta', ctaData)}>Save CTA Changes</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default AdminDashboard;