import type { FaqItem } from "@/components/FaqSection";

export interface CategoryContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Lower-case plural used in sentences: "6 used cars under $10,000 in stock" */
  noun: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqTitle: string;
  faq: FaqItem[];
}

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  "used-cars-under-10000-calgary": {
    title: "Used Cars Under $10,000 in Calgary, AB | Pulse Drive Motors",
    description:
      "Used cars, SUVs and minivans under $10,000 for sale in Calgary. See live prices, mileage and photos, then book a test drive at Pulse Drive Motors, 831 48 Ave SE.",
    h1: "Used Cars Under $10,000 in Calgary",
    intro:
      "Every vehicle on this page is in stock at our Calgary lot and priced at $10,000 or less before GST. The list updates as cars arrive and sell.",
    noun: "vehicles at $10,000 or less",
    sections: [
      {
        heading: "What to expect from a used car under $10,000",
        paragraphs: [
          "At this price most vehicles in Calgary are around ten years old or have more than 150,000 km. That is normal, and it is not a reason to walk away. How a car was maintained matters more than the number on the odometer: an older car with regular oil changes is usually a safer choice than a newer one with no records.",
          "Decide what you need before you compare prices. A compact hatchback or sedan costs the least to fuel and insure. A minivan gives you the most space for the money. An older luxury model can look like a bargain, but parts and repairs still cost what they did when the car was new.",
        ],
      },
      {
        heading: "What to check before you buy",
        paragraphs: [
          "Start the engine cold if you can, and listen for noises that fade as it warms up. On the test drive, notice whether the transmission shifts smoothly, the brakes pull to one side, or the steering vibrates at highway speed. Look underneath and around the wheel arches for rust, since Calgary roads see gravel and de-icing products all winter.",
          "Read the vehicle history report, and look at the tires. A new set of winter tires is a real cost at this budget, so tires in good condition are worth something.",
          "When you buy from a dealer in Alberta, you must be given a Mechanical Fitness Assessment before the sale. It is valid for 120 days. It is a basic safety check, not a guarantee, so you are always free to have an independent mechanic look at the car as well.",
        ],
      },
    ],
    faqTitle: "Buying a Car Under $10,000: FAQ",
    faq: [
      {
        q: "How much tax will I pay on a $10,000 used car in Alberta?",
        a: "Alberta has no provincial sales tax, so you pay only 5% GST when you buy from a dealer. On a $10,000 vehicle that is $500, for a total of $10,500 before registration and insurance.",
      },
      {
        q: "Can I finance a used car under $10,000?",
        a: "Often, yes. Lenders look at the age and mileage of the vehicle as well as your credit, so the options depend on the specific car. Send us a financing application and tell us which vehicle you're interested in.",
      },
      {
        q: "Is high mileage a problem?",
        a: "Not by itself. Highway kilometres with regular maintenance wear a car less than short city trips with skipped oil changes. Check the history report and service records, and take a proper test drive.",
      },
      {
        q: "Can I trade in my current car toward one of these?",
        a: "Yes. Fill out our trade-in form with the year, mileage and condition of your vehicle, and we'll get back to you about an offer.",
      },
    ],
  },
  "used-minivans-7-seaters-calgary": {
    title: "Used Minivans & 7-Seater SUVs in Calgary, AB | Pulse Drive Motors",
    description:
      "Used minivans and 7-passenger SUVs for sale in Calgary. Compare seating, drivetrain, mileage and price on vehicles in stock now at Pulse Drive Motors.",
    h1: "Used Minivans & 7-Seaters in Calgary",
    intro:
      "Minivans and three-row SUVs that are on our Calgary lot right now. Each listing shows the number of seats, drivetrain, mileage and price.",
    noun: "minivans and 7-seaters",
    sections: [
      {
        heading: "Minivan or 7-seat SUV?",
        paragraphs: [
          "A minivan is the practical choice if you use the third row every week. Sliding doors are easier in tight parking lots, adults can sit in the back, and there is still room for a stroller or hockey bags behind the last row. Minivans also usually cost less than an SUV of the same age.",
          "A three-row SUV makes more sense if you drive to the mountains, tow, or live on a street that is plowed late. You get all-wheel or four-wheel drive and more ground clearance. The trade-off is a tighter third row and less cargo space when all the seats are in use.",
        ],
      },
      {
        heading: "What to check on a used family vehicle",
        paragraphs: [
          "Open and close both sliding doors several times, with the handle, the key fob and the interior switch. Power door repairs can be expensive. Fold and unfold every row of seats, and test every seat belt. If you use child seats, bring them to the test drive and install them where they will actually go.",
          "Check the rear heating and air conditioning separately from the front. In a Calgary January your passengers in the third row will notice. On an SUV, ask about the all-wheel-drive service history, and make sure all four tires match.",
          "Most minivans are front-wheel drive. With good winter tires they handle city driving well, so don't rule one out only because it isn't all-wheel drive.",
        ],
      },
    ],
    faqTitle: "Used Minivans & 7-Seaters: FAQ",
    faq: [
      {
        q: "Is a front-wheel-drive minivan good enough for Calgary winters?",
        a: "For most city and highway driving, yes, as long as it has proper winter tires. If you regularly drive unplowed rural roads or steep mountain access roads, an SUV with all-wheel or four-wheel drive is the better choice.",
      },
      {
        q: "Will three child seats fit in one row?",
        a: "It depends on the vehicle and on the width of your seats. Bring them with you to the test drive and try before you buy.",
      },
      {
        q: "What is the difference between a 7-seater and an 8-seater?",
        a: "Usually the second row. Two separate captain's chairs make seven seats and leave a path to the back, while a three-person bench makes eight. The seat count is shown on each vehicle's page.",
      },
      {
        q: "Can I finance a used minivan?",
        a: "Yes, you can apply online through our financing page. Approval and rates depend on your credit, income, and the age and mileage of the vehicle.",
      },
    ],
  },
  "used-suvs-under-15000-calgary": {
    title: "Used SUVs Under $15,000 in Calgary, AB | Pulse Drive Motors",
    description:
      "Used SUVs under $15,000 for sale in Calgary, including AWD and 4WD models. Check live prices, mileage and photos, and book a test drive at Pulse Drive Motors.",
    h1: "Used SUVs Under $15,000 in Calgary",
    intro:
      "SUVs and crossovers in stock at our Calgary lot, all priced at $15,000 or less before GST. Check each listing for the drivetrain, mileage and full photo gallery.",
    noun: "SUVs at $15,000 or less",
    sections: [
      {
        heading: "AWD or 4WD for Alberta roads?",
        paragraphs: [
          "All-wheel drive works by itself and sends power to the wheels that have grip. It suits snowy city streets and trips to Banff or Canmore. Many four-wheel-drive systems let you choose the mode, which helps on gravel, deep snow or rough access roads.",
          "Neither one helps you stop. Winter tires make the biggest difference to braking on ice, and they matter more than the badge on the tailgate. Keep part of your budget for a set if the vehicle doesn't come with them.",
        ],
      },
      {
        heading: "How to choose an SUV at this budget",
        paragraphs: [
          "Under $15,000 you are usually choosing between a newer compact SUV and an older, larger or more premium one. The compact will cost less to fuel, insure and repair. The larger one gives you space, power and often a nicer interior, with higher running costs.",
          "On the test drive, find an empty parking lot and turn slowly in a full circle both ways. Clicking or binding can point to worn joints or a problem in the all-wheel-drive system. Check that all four tires are the same model with similar wear, because mismatched tires put extra strain on the drivetrain. Ask when the differential and transfer case fluids were last changed.",
          "An Alberta dealer must give you a Mechanical Fitness Assessment before the sale. Use it together with the vehicle history report, and have an independent mechanic inspect the SUV if you want a second opinion.",
        ],
      },
    ],
    faqTitle: "Used SUVs Under $15,000: FAQ",
    faq: [
      {
        q: "How much will a $15,000 SUV cost with tax in Alberta?",
        a: "You pay 5% GST and no provincial sales tax when you buy from an Alberta dealer. On $15,000 that is $750, for a total of $15,750 before registration and insurance.",
      },
      {
        q: "Do I still need winter tires with all-wheel drive?",
        a: "We recommend them. All-wheel drive helps you get moving, but braking and cornering on ice depend on the tires. Winter tires aren't required by law in Alberta, though they make a clear difference below about 7°C.",
      },
      {
        q: "Which of these SUVs have three rows of seats?",
        a: "Each vehicle's page lists the number of seats. We also keep a separate page of minivans and 7-seaters, so you can see every three-row option in one place.",
      },
      {
        q: "Can I book a test drive online?",
        a: "Yes. Open the SUV you like, press Book Test Drive, and choose a date and time. We'll contact you to confirm.",
      },
    ],
  },
};
