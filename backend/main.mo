import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  module CountriesAndServicesEntry {
    public type Type = {
      country : Text;
      services : [Text];
    };

    public func compare(entry1 : Type, entry2 : Type) : Order.Order {
      Text.compare(entry1.country, entry2.country);
    };
  };

  module ServiceInquiry {
    public type Type = {
      id : Nat;
      timestamp : Time.Time;
      name : Text;
      email : Text;
      phone : Text;
      country : Text;
      serviceType : Text;
      message : Text;
    };

    public func compare(serviceInquiry1 : Type, serviceInquiry2 : Type) : Order.Order {
      Nat.compare(serviceInquiry1.id, serviceInquiry2.id);
    };
  };

  module ContactMessage {
    public type Type = {
      id : Nat;
      timestamp : Time.Time;
      name : Text;
      email : Text;
      message : Text;
    };

    public func compare(message1 : Type, message2 : Type) : Order.Order {
      Nat.compare(message1.id, message2.id);
    };
  };

  module BookingRequest {
    public type Type = {
      id : Nat;
      timestamp : Time.Time;
      name : Text;
      destination : Text;
      travelDates : Text;
      travelers : Nat;
      notes : Text;
    };

    public func compare(bookingRequest1 : Type, bookingRequest2 : Type) : Order.Order {
      Nat.compare(bookingRequest1.id, bookingRequest2.id);
    };
  };

  module CompanyInfo {
    public type Type = {
      address : Text;
      phone : Text;
      email : Text;
      businessHours : Text;
    };
  };

  let countriesAndServices = Map.empty<Text, [Text]>();
  let serviceInquiries = Map.empty<Nat, ServiceInquiry.Type>();
  let contactMessages = Map.empty<Nat, ContactMessage.Type>();
  let bookingRequests = Map.empty<Nat, BookingRequest.Type>();

  let companyInfo : CompanyInfo.Type = {
    address = "123 Global Street, World City";
    phone = "+123 456 7890";
    email = "info@globaltravel.com";
    businessHours = "Mon-Fri: 9am - 6pm";
  };

  var nextServiceInquiryId = 1;
  var nextContactMessageId = 1;
  var nextBookingRequestId = 1;

  // Countries & Services Functions
  public shared ({ caller }) func addCountryServices(country : Text, servicesArray : [Text]) : async () {
    if (countriesAndServices.containsKey(country)) {
      Runtime.trap("Services for this country already exist");
    };
    countriesAndServices.add(country, servicesArray);
  };

  public shared ({ caller }) func updateCountryServices(country : Text, servicesArray : [Text]) : async () {
    if (not countriesAndServices.containsKey(country)) {
      Runtime.trap("Country does not exist");
    };
    countriesAndServices.add(country, servicesArray);
  };

  public query ({ caller }) func getCountriesAndServices() : async [CountriesAndServicesEntry.Type] {
    countriesAndServices.toArray().map(
      func((country, services)) {
        {
          country;
          services;
        };
      }
    ).sort();
  };

  // Service Inquiry Functions
  public shared ({ caller }) func submitServiceInquiry(name : Text, email : Text, phone : Text, country : Text, serviceType : Text, message : Text) : async Nat {
    let inquiry : ServiceInquiry.Type = {
      id = nextServiceInquiryId;
      timestamp = Time.now();
      name;
      email;
      phone;
      country;
      serviceType;
      message;
    };
    serviceInquiries.add(nextServiceInquiryId, inquiry);
    nextServiceInquiryId += 1;
    inquiry.id;
  };

  public query ({ caller }) func getAllServiceInquiries() : async [ServiceInquiry.Type] {
    serviceInquiries.values().toArray().sort();
  };

  // Contact Message Functions
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async Nat {
    let contact : ContactMessage.Type = {
      id = nextContactMessageId;
      timestamp = Time.now();
      name;
      email;
      message;
    };
    contactMessages.add(nextContactMessageId, contact);
    nextContactMessageId += 1;
    contact.id;
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage.Type] {
    contactMessages.values().toArray().sort();
  };

  // Booking Request Functions
  public shared ({ caller }) func submitBookingRequest(name : Text, destination : Text, travelDates : Text, travelers : Nat, notes : Text) : async Nat {
    let booking : BookingRequest.Type = {
      id = nextBookingRequestId;
      timestamp = Time.now();
      name;
      destination;
      travelDates;
      travelers;
      notes;
    };
    bookingRequests.add(nextBookingRequestId, booking);
    nextBookingRequestId += 1;
    booking.id;
  };

  public query ({ caller }) func getAllBookingRequests() : async [BookingRequest.Type] {
    bookingRequests.values().toArray().sort();
  };

  // Company Info
  public query ({ caller }) func getCompanyInfo() : async CompanyInfo.Type {
    companyInfo;
  };
};
