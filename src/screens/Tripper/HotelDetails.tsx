import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, View, Text, Image, TextInput, TouchableOpacity, Modal } from 'react-native';
import { Images } from '../../assets/images';
import { globalStyles } from '../../utils/globalStyles';
import { Sizes } from '../../utils/sizes';
import { Colors } from '../../utils/colors';
import { Icons } from '../../assets/icons';
import { Fonts } from '../../assets/fonts';
import { CommonActions } from '@react-navigation/native';
import { Routes } from '../../navigation/routes';
import { activeBaseURL } from '../../constants/apiConstant';

const HotelDetails = ({ route, navigation }) => {
    const { car, pickUpLocation } = route?.params;
    const imageUrl = `https://bbqbcsepkrwnyqxscnom.supabase.co/storage/v1/object/public/tempstays/${car?.imgUrl[0]}`;
    const [isModalVisible, setModalVisible] = useState(false);
    const showDialog = () => {
        setModalVisible(true);
    };

    console.log('carcarcar', car);
    const handleCloseModal = () => {
        setModalVisible(false); // Hide modal when "OK" is pressed
        navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: Routes.Home }],
            })
        );

    };



    const [propertyDetails, setPropertyDetails] = useState(null);

    const fetchPropertyDetails = async () => {
        const url = `${activeBaseURL}properties/details?name=Paradise%20Holidays`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Property Details:', data);

            // Process or return the data
            return data;
        } catch (error) {
            console.error('Error fetching property details:', error);
            return null;
        }
    };

    useEffect(() => {
        const getPropertyDetails = async () => {
            const details = await fetchPropertyDetails();
            setPropertyDetails(details);
        };

        getPropertyDetails();
    }, []);

    console.log('propertyDetailspropertyDetails', propertyDetails);
    //     {"id": 18, "imgUrl": ["0.3761520698215248.Hero", "0.7535905467845505.Property", "0.21744747042655388.room", "0.8678293421026502.living area", "0.7525270176799654.kitchen", "0.7285256707030323.washroom", "0.0074886513788987585.bedroom 2", "0.17994816111450018.balcony", "0.8760473503487558.pool"], "name": "Aishwaryam Luxury Pool Villa ", "pricePerNight": 7000}
    //  LOG  carrr {"id": 18, "imgUrl": ["0.3761520698215248.Hero", "0.7535905467845505.Property", "0.21744747042655388.room", "0.8678293421026502.living area", "0.7525270176799654.kitchen", "0.7285256707030323.washroom", "0.0074886513788987585.bedroom 2", "0.17994816111450018.balcony", "0.8760473503487558.pool"], "name": "Aishwaryam Luxury Pool Villa ", "pricePerNight": 7000}

    const [activeTab, setActiveTab] = useState('Accessibility');

    const tabs = [
        { key: 'Accessibility', label: 'Accessibility & Attractions' },
        { key: 'Overview', label: 'Overview' },
        { key: 'Rooms', label: 'Rooms' },
        { key: 'Amenities', label: 'Amenities' },
        { key: 'Reviews', label: 'Reviews' },
    ];

    const getTopThreeMainText = (attractions: any) => {
        if (!Array.isArray(attractions) || attractions.length === 0) {
            return [];
        }

        // Extract `main_text` from the structured formatting of each attraction
        return attractions
            .map((attraction) => attraction.structured_formatting?.main_text)
            .filter(Boolean) // Remove any undefined or null values
            .slice(0, 3); // Take the first 3 items
    };

    const topThreeMainTexts = getTopThreeMainText(car?.attractions?.predictions);
    const topThreeMainTextsCafe = getTopThreeMainText(car?.cafe?.predictions);
    console.log('cafedf-->', car);

    const roomDetails = {
        features: [
            'Double bed (2 people)',
            'Attached bathroom (private)',
            'Air conditioning',
            'Power sockets',
            'TV',
            'Toiletries',
            'Electric Kettle',
            'River view',
        ],
        description: `
          The comfortable queen-size bed, adorned with luxurious linens. Unwind with a book or catch up on your favorite shows on the flat-screen TV conveniently placed for your entertainment. Stay connected with the world using the complimentary high-speed Wi-Fi available throughout the room.
          The en-suite bathroom is a sanctuary of indulgence. Pamper yourself with the invigorating rain shower and indulge in the provided deluxe toiletries. Plush towels and a spacious vanity complete the perfect setup for your daily grooming routine.
          With its inviting ambiance and careful attention to detail, Room A offers an oasis of relaxation and a retreat from the outside world. Experience the epitome of comfort and style during your stay in this exquisite room.
          Book now and embark on a memorable journey of tranquility and refinement.
        `,
    };

    const amenities = [
        '🍽️ Breakfast & Dinner',
        '🧺 Laundry facilities',
        '🌬️ Airconditioning',
        '🌊 River view',
        '🧹 Housekeeping',
        '🔋 Power backup',
        '🖥️ Work desk',
        '📺 TV',
        '📶 WiFi',
        '🚗 Free parking',
        '🎥 CCTV',
        '🏊 Swimming pool',
        '🏋️ Gym',
        '🎲 Board games',
        '🍴 Dining area',
        '🌲 Outdoor area',
        '🐕 Pet friendly',
        '🚕 Paid pick and drop transfers',
    ];

    const checkInPolicy = {
        checkInTime: '1 p.m.',
        earlyCheckIn: 'Early check-in is available as per the availability of rooms.',
    };

    const checkOutPolicy = {
        checkOutTime: '11 a.m.',
        petPolicy: [
            'Pet food not available on the property.',
            'Pets are allowed to move around with a leash.',
        ],
    };

    const reviews = [
        {
            name: 'Ramesh Choudhary',
            date: '07 Apr 2023',
            rating: '★★★★☆ 4.0/5',
            review:
                'Staying at this homestay was an absolute delight! The hosts were incredibly welcoming and made me feel like part of their family. The room was cozy and beautifully decorated, with all the amenities I needed. The location was perfect, with easy access to nearby attractions. I highly recommend this homestay for a warm and authentic experience!',
        },
        {
            name: 'Roshni Das',
            date: '20 July 2023',
            rating: '★★★★☆ 4.0/5',
            review:
                "I had a fantastic time at this homestay! The room was spacious and immaculately clean, and the bed was incredibly comfortable. The hosts went above and beyond to ensure my stay was enjoyable, providing helpful tips on local attractions and making me feel right at home. The breakfast spread was delicious, with a variety of options to choose from. I can't wait to come back!",
        },
    ];

    const faqs = [
        {
            question: 'How do I make a reservation?',
            answer:
                'Making a reservation is easy! Simply visit our website and select your desired destination, travel dates, and accommodation preferences. Follow the prompts to complete the booking process, and you are all set!',
        },
        {
            question: 'Can I make changes to my reservation?',
            answer:
                'Yes, you can make changes to your reservation by visiting your account on our website. Select your booking and choose the option to modify the details.',
        },
        {
            question: 'What is your Cancellation policy?',
            answer:
                'Our cancellation policy varies depending on the accommodation. Please refer to the specific property’s cancellation terms during booking.',
        },
        {
            question: 'What if I have a problem during my trip?',
            answer:
                "If you encounter any issues during your trip, please contact our 24/7 customer support team. We're here to help resolve your concerns as quickly as possible.",
        },
    ];

    // Render content for each tab
    const renderTabContent = () => {
        switch (activeTab) {
            case 'Accessibility':
                return (
                    <ScrollView>
                        <Text style={styles.sectionHeader}>🎡 Attractions</Text>
                        {topThreeMainTexts?.length > 0 ? (<>
                            <View style={styles.attractionList}>
                                {topThreeMainTexts.map((text, index) => (
                                    <Text key={index} style={{ fontSize: 16, marginBottom: 5 }}>
                                        • {text}
                                    </Text>
                                ))}
                            </View>
                        </>) : (<>
                            <Text>
                                (No nearby places fetched.)
                            </Text>
                        </>)}

                        <Text style={styles.sectionHeader}>🍴 Restaurants & Cafes</Text>
                        {topThreeMainTextsCafe?.length > 0 ? (<>
                            <View style={styles.attractionList}>
                                {topThreeMainTextsCafe.map((text, index) => (
                                    <Text key={index} style={{ fontSize: 16, marginBottom: 5 }}>
                                        • {text}
                                    </Text>
                                ))}
                            </View>
                        </>) : (<>
                            <Text>
                                (No nearby cafes fetched.)
                            </Text>
                        </>)}
                        <Text style={styles.sectionHeader}>🚌 Closest Railway Station</Text>
                        <Text style={styles.text}>
                            {propertyDetails?.res?.property?.nearestRailway}
                        </Text>

                        <Text style={styles.sectionHeader}>🚌 Closest Bus Stand</Text>
                        <Text style={styles.text}>
                            {propertyDetails?.res?.property?.nearestBusStation}
                        </Text>



                    </ScrollView>
                );
            case 'Overview':
                return (
                    <View>

                        <Text style={styles.text}>{propertyDetails?.res?.property?.maxGuests} Guests, 1 Bedrooms</Text>
                        <Text style={styles.subTitle}>Popular amenities</Text>
                        <View style={styles.amenities}>
                            <Text style={styles.amenity}>📶 Wifi</Text>
                            <Text style={styles.amenity}>🍽️ Breakfast & Dinner</Text>
                            <Text style={styles.amenity}>🌊 River view</Text>
                            <Text style={styles.amenity}>🧺 Laundry</Text>
                        </View>
                    </View>
                );
            case 'Rooms':
                return (
                    <View>
                        <Text style={styles.sectionHeader}>Rooms</Text>
                        <Text style={styles.text}>
                            ⭐ 4.0/5 Ratings
                        </Text>
                        <ScrollView contentContainerStyle={styles.container}>
                            <Text style={styles.heading}>Room Features and Amenities</Text>
                            {roomDetails.features.map((feature, index) => (
                                <Text key={index} style={styles.bulletPoint}>
                                    • {feature}
                                </Text>
                            ))}

                            <Text style={styles.heading}>Room Description</Text>
                            <Text style={styles.description}>{roomDetails.description.trim()}</Text>
                        </ScrollView>

                    </View>
                );
            case 'Amenities':
                return (
                    <View>
                        <ScrollView contentContainerStyle={styles.container}>
                            {/* Amenities Section */}
                            <Text style={styles.heading}>Amenities & Facilities</Text>
                            {amenities.map((amenity, index) => (
                                <Text key={index} style={styles.bulletPoint}>
                                    {amenity}
                                </Text>
                            ))}

                            {/* Check-In Section */}
                            <Text style={styles.heading}>Check-in Time</Text>
                            <Text style={styles.detail}>{checkInPolicy.checkInTime}</Text>
                            <Text style={styles.detail}>{checkInPolicy.earlyCheckIn}</Text>

                            {/* Check-Out Section */}
                            <Text style={styles.heading}>Check-out Time</Text>
                            <Text style={styles.detail}>{checkOutPolicy.checkOutTime}</Text>

                            {/* Pet Policy */}
                            <Text style={styles.heading}>Pet Policy</Text>
                            {checkOutPolicy.petPolicy.map((policy, index) => (
                                <Text key={index} style={styles.bulletPoint}>
                                    • {policy}
                                </Text>
                            ))}
                        </ScrollView>
                    </View>
                );
            case 'Reviews':
                return (
                    <View>
                        <ScrollView contentContainerStyle={styles.container}>
                            {/* Reviews Section */}
                            <Text style={styles.heading}>Reviews</Text>
                            {reviews.map((review, index) => (
                                <View key={index} style={styles.reviewContainer}>
                                    <Text style={styles.reviewerName}>{review.name}</Text>
                                    <Text style={styles.reviewDate}>{review.date}</Text>
                                    <Text style={styles.rating}>{review.rating}</Text>
                                    <Text style={styles.review}>{review.review}</Text>
                                </View>
                            ))}

                            {/* FAQ Section */}
                            <Text style={styles.heading}>FAQ</Text>
                            {faqs.map((faq, index) => (
                                <View key={index} style={styles.faqContainer}>
                                    <Text style={styles.question}>{faq.question}</Text>
                                    <Text style={styles.answer}>{faq.answer}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                );
            default:
                return null;
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={[globalStyles.flexRow, { paddingTop: 10, marginTop: 0, paddingHorizontal: 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image source={Icons.arrowLeft} resizeMode="contain" style={{ height: Sizes._32, width: Sizes._32 }} />
                </TouchableOpacity>
                <Text style={{ fontFamily: Fonts.ManropeSemiBold, fontSize: Sizes._20, color: Colors.Black, marginLeft: Sizes._10, lineHeight: 32 }}>Home Stays</Text>
            </View>
            <View style={styles.imageGallery}>
                <Image
                    source={{ uri: imageUrl }}
                    style={styles.mainImage}
                />
                {/* <View style={styles.sideImages}>
                    <Image
                        source={{uri: imageUrl}}
                        style={styles.sideImage}
                    />
                    <Image
                        source={{uri: imageUrl}}
                        style={styles.sideImage}
                    />
                </View> */}
            </View>
            <View style={styles.details}>
                <Text style={styles.title}>{car?.name}</Text>
                <Text style={styles.location}>📍{pickUpLocation}</Text>



                <TouchableOpacity style={styles.bookButton} onPress={showDialog} >
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>

            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabContainer}>
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab.key}
                        style={[styles.tabButton, activeTab === tab.key && styles.activeTab]}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Content */}
            <View style={styles.contentContainer}>{renderTabContent()}</View>
            {/* Modal for Success Message */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isModalVisible}
                onRequestClose={handleCloseModal}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>We have got your booking request, Our Trip Expert will reach you shortly.</Text>
                        <TouchableOpacity style={styles.okButton} onPress={handleCloseModal}>
                            <Text style={styles.okButtonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
};

const PropertyDetails = () => {
    return (
        <View style={styles.propertyDetails}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Property managed by</Text>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <View>
                        <Text style={styles.itemTitle}>Vishal & Vikas</Text>
                        <Text style={styles.itemSubtitle}>Hosting since 2018, Speaks Hindi, English</Text>
                    </View>
                </View>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <View>
                        <Text style={styles.itemTitle}>Convenient Spot</Text>
                        <Text style={styles.itemSubtitle}>
                            well-located and offers ease of access to nearby attractions or amenities.
                        </Text>
                    </View>
                </View>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <View>
                        <Text style={styles.itemTitle}>Flexible Cancellation</Text>
                        <Text style={styles.itemSubtitle}>Before 1 Jun 2023</Text>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <TouchableOpacity style={[styles.button, styles.primaryButton]}>
                    <Image
                        source={{ uri: 'https://placehold.co/20x20' }}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.buttonText}>Property Highlights</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
                    <Image
                        source={{ uri: 'https://placehold.co/20x20' }}
                        style={styles.buttonIcon}
                    />
                    <Text style={styles.buttonText}>Activities & Attractions</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Room features and amenities</Text>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <Text style={styles.itemTitle}>Double bed (2 people)</Text>
                </View>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <Text style={styles.itemTitle}>Attached bathroom (private)</Text>
                </View>
                <View style={styles.item}>
                    <Image
                        source={{ uri: '' }}
                        style={styles.icon}
                    />
                    <Text style={styles.itemTitle}>Airconditioning</Text>
                </View>
            </View>
        </View>
    );
};

const RoomDescription = () => {
    return (
        <View style={styles.roomDescription}>
            <Text style={styles.heading}>Room Description</Text>
            <View style={styles.listContainer}>
                <Text style={styles.listItem}>
                    The comfortable queen-size bed, adorned with luxurious linens. Unwind with a book or catch up on your favorite shows on the flat-screen TV conveniently placed for your entertainment. Stay...
                </Text>
            </View>
            {/* <View style={styles.images}>
                <Image source={{uri: ''}} style={styles.image} />
                <Image source={{uri: ''}} style={styles.image} />
                <Image source={{uri: ''}} style={styles.image} />
            </View> */}
        </View>
    );
};

const GuestReviews = () => {
    return (
        <View style={styles.guestReviews}>
            <Text style={styles.heading}>Guest Reviews</Text>
            <View style={styles.reviewSummary}>
                <Text style={styles.stars}>⭐⭐⭐⭐</Text>
                <Text style={styles.rating}>4.0/5</Text>
            </View>
            <View style={styles.review}>
                <View style={styles.reviewHeader}>
                    {/* <Image source={{uri: ''}} style={styles.reviewerImage} /> */}
                    <View>
                        <Text style={styles.reviewDate}>09 April 2023</Text>
                        <Text style={styles.reviewerName}>Ramesh Choudhary</Text>
                        <Text style={styles.reviewerTitle}>Software Engineer</Text>
                    </View>
                </View>
                <View style={styles.reviewBody}>
                    <Text style={styles.reviewRating}>4.0/5</Text>
                    <Text style={styles.reviewText}>
                        "Staying at this homestay was an absolute delight! The hosts were incredibly welcoming and made me..."
                    </Text>
                </View>
            </View>
        </View>
    );
};

const PhotoGallery = () => {
    return (
        <View style={styles.photoGallery}>
            <Text style={styles.title}>Photos by Guests</Text>
            <View style={styles.mainPhoto}>
                <Image source={{ uri: imageUrl }} style={styles.mainImage} />
            </View>
            <View style={styles.thumbnailPhotos}>
                <Image source={{ uri: imageUrl }} style={styles.thumbnailImage} />
                <Image source={{ uri: imageUrl }} style={styles.thumbnailImage} />
                <Image source={{ uri: imageUrl }} style={styles.thumbnailImage} />
                <Image source={{ uri: imageUrl }} style={styles.thumbnailImage} />
            </View>
            <TouchableOpacity>
                <Text style={styles.viewAll}>View all</Text>
            </TouchableOpacity>
        </View>
    );
};

const App = ({ route }) => {
    console.log('HotelDetailsHotelDetails', route);
    return (
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
            <View style={styles.container}>
                <HotelDetails />
                <PropertyDetails />
                <RoomDescription />
                <GuestReviews />
                <PhotoGallery />
                {/* <KnowAvailability /> */}
            </View>
        </ScrollView>
    );
};

const KnowAvailability = () => {
    return (
        <View style={styles.container}>
            {/* <Text style={styles.title}>Know Availability</Text> */}
            {/* <View style={styles.dateInputs}>
                <View style={styles.dateInput}>
                    <Text style={styles.label}>Check-in</Text>
                    <TextInput style={styles.input} value="1/01/2023" editable={false} />
                </View>
                <View style={styles.dateInput}>
                    <Text style={styles.label}>Check-out</Text>
                    <TextInput style={styles.input} value="4/01/2023" editable={false} />
                </View>
            </View> */}
            {/* <View style={styles.calendar}>
                <View style={styles.calendarHeader}>
                    <TouchableOpacity style={styles.navButton}>
                        <Text>{'<'}</Text>
                    </TouchableOpacity>
                    <Text style={styles.monthYear}>JAN 2022</Text>
                    <TouchableOpacity style={styles.navButton}>
                        <Text>{'>'}</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.calendarBody}>
                    <View style={styles.weekDays}>
                        <Text style={styles.weekDay}>S</Text>
                        <Text style={styles.weekDay}>M</Text>
                        <Text style={styles.weekDay}>T</Text>
                        <Text style={styles.weekDay}>W</Text>
                        <Text style={styles.weekDay}>T</Text>
                        <Text style={styles.weekDay}>F</Text>
                        <Text style={styles.weekDay}>S</Text>
                    </View>
                    <View style={styles.days}>
                        {Array.from({ length: 35 }, (_, i) => (
                            <Text
                                key={i}
                                style={[
                                    styles.day,
                                    i >= 5 && i <= 34 ? styles.activeDay : null
                                ]}
                            >
                                {i >= 5 && i <= 34 ? i - 4 : ''}
                            </Text>
                        ))}
                    </View>
                </View>
            </View> */}
            <View style={styles.footer}>
                <Text style={styles.price}>₹4000/night</Text>
                <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    reviewContainer: {
        marginBottom: 16,
        padding: 10,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 2,
    },
    reviewerName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    reviewDate: {
        fontSize: 12,
        color: '#555',
        marginBottom: 4,
    },
    rating: {
        fontSize: 14,
        color: '#FFD700', // Gold color for stars
        marginBottom: 6,
    },
    review: {
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
    },
    faqContainer: {
        marginBottom: 12,
        padding: 10,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 2,
    },
    question: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    answer: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
    },
    detail: {
        fontSize: 16,
        color: '#555',
        marginBottom: 8,
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    bulletPoint: {
        fontSize: 16,
        marginBottom: 8,
        color: '#555',
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#444',
        marginTop: 10,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#f8f8f8',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingVertical: 10,
    },
    tabButton: {
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginRight: 5,
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: '#007bff',
    },
    tabText: {
        fontSize: 16,
        color: '#555',
    },
    activeTabText: {
        color: '#007bff',
        fontWeight: 'bold',
    },
    contentContainer: {
        flex: 1,
        padding: 10,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        marginBottom: 5,
    },

    scrollViewContent: {
        flexGrow: 1,
    },
    container: {
        padding: 5,
        fontFamily: 'Arial, sans-serif',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#555',
    },
    dateInputs: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 20,
    },
    dateInput: {
        alignItems: 'center',
    },
    label: {
        fontSize: 14,
        color: '#888',
        marginBottom: 5,
    },
    input: {
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        padding: 10,
        textAlign: 'center',
        width: 100,
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
    },
    calendar: {
        backgroundColor: '#fff',
        borderRadius: 10,
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
        padding: 10,
        marginBottom: 20,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    navButton: {
        backgroundColor: '#e0eaff',
        borderRadius: 50,
        paddingVertical: 5,
        paddingHorizontal: 10,
        fontSize: 18,
    },
    monthYear: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    calendarBody: {
        textAlign: 'center',
    },
    weekDays: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    weekDay: {
        width: 30,
        textAlign: 'center',
    },
    days: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    day: {
        width: 30,
        height: 30,
        lineHeight: 30,
        margin: 5,
        borderRadius: 50,
        backgroundColor: '#f5f5f5',
        fontWeight: 'bold',
        color: '#aaa',
        textAlign: 'center',
    },
    activeDay: {
        backgroundColor: '#e0eaff',
        color: '#000',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#e0eaff',
        padding: 10,
        borderRadius: 10,
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    bookButton: {
        backgroundColor: '#007bff',
        borderRadius: 5,
        paddingVertical: 10,
        paddingHorizontal: 20,
        alignContent: 'center',
        alignSelf: 'flex-end',
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 16,
    },
    imageGallery: {
        display: 'flex',
        flexDirection: 'column',
        padding: 10,
    },
    mainImage: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginBottom: 10,
    },
    sideImages: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 8,
    },
    sideImage: {
        width: '48%',
        height: 100,
        borderRadius: 8,
        position: 'relative',
    },
    photoCount: {
        position: 'relative',
    },
    photoOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    photoText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    details: {
        padding: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    location: {
        color: '#888',
        marginBottom: 5,
    },
    rating: {
        marginBottom: 5,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratings: {
        marginLeft: 5,
    },
    info: {
        color: '#555',
        marginBottom: 10,
    },
    subTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    amenities: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 10,
    },
    amenity: {
        backgroundColor: '#e0eaff',
        color: '#007bff',
        padding: 5,
        borderRadius: 5,
        marginRight: 5,
        marginBottom: 5,
    },
    viewAll: {
        color: '#007bff',
        textDecorationLine: 'underline',
    },
    propertyDetails: {
        padding: 10,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    item: {
        display: 'flex',
        flexDirection: 'row',
        marginBottom: 5,
    },
    icon: {
        width: 20,
        height: 20,
        marginRight: 10,
    },
    itemTitle: {
        fontWeight: 'bold',
    },
    itemSubtitle: {
        color: '#888',
    },
    button: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
    },
    buttonText: {
        color: '#fff',
        marginLeft: 5,
    },
    primaryButton: {
        backgroundColor: '#007bff',
    },
    secondaryButton: {
        backgroundColor: '#A6CEF2',
    },
    roomDescription: {
        padding: 10,
    },
    heading: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    listContainer: {
        marginBottom: 10,
    },
    listItem: {
        marginBottom: 10,
    },
    images: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    image: {
        width: '30%',
        height: 150,
        borderRadius: 8,
    },
    guestReviews: {
        padding: 10,
    },
    reviewSummary: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    stars: {
        fontSize: 20,
        marginRight: 10,
    },
    review: {
        backgroundColor: '#A6CEF2',
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
    },
    reviewHeader: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    reviewerImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
    reviewDate: {
        fontWeight: 'bold',
        marginRight: 5,
    },
    reviewerName: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
    reviewerTitle: {
        color: '#888',
    },
    reviewBody: {},
    reviewRating: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
    reviewText: {},
    photoGallery: {
        padding: 10,
    },
    thumbnailPhotos: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    thumbnailImage: {
        width: '23%',
        height: 80,
        borderRadius: 8,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
    },
    modalView: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 16,
        fontFamily: Fonts.ManropeRegular,
    },
    okButton: {
        backgroundColor: '#0056FB',
        padding: 10,
        borderRadius: 5,
    },
    okButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: Fonts.ManropeRegular,
    },
});

export default HotelDetails;

