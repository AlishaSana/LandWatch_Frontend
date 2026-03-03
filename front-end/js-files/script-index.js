function initMap() {
    // Create the map centered on the whole world
    const map = new google.maps.Map(document.getElementById("map"), {
        center: { lat: 20, lng: 0 }, //roughly world middle
        zoom: 2,                     //zoomed out to show the world view
    });

    // Reference to the sidebar list
    const reportList = document.getElementById("report-list");

    //Mock data array
    const mockReports = [
        {id: 1, title: "Illegal Tree Felling", description: "Trees cut near the park", lat: 51.5074, lng: -0.1278, date: "2025-11-15", address: "London, UK"},
        {id: 2, title: "Illegal Construction", description: "New building without permit", lat: 48.8566, lng: 2.3522, date: "2025-11-20", address: "Paris, France"},
        {id: 3, title: "Dumping Waste", description: "Waste dumped near river", lat: 40.7128, lng: -74.0060, date: "2025-11-22", address: "New York, USA"},
        {id: 4, title: "Illegal Land Clearing", description: "Area cleared without permission", lat: 51.5071, lng: -0.1285, date: "2025-11-25", address: "London, UK"},
        {id: 5, title: "Burning Land", description: "Land burned illegally", lat: 51.5072, lng: -0.1280,date: "2025-11-26",address: "London, UK"},
        {id: 6, title: "Illegal Tree Felling", description: "Unauthorized cutting of woodland", lat: 56.4907, lng: -4.2026, date: "2025-12-01", address: "Scotland, UK"},
        {id: 7, title: "Illegal Tree Felling", description: "Multiple trees removed without approval", lat: 52.4862, lng: -1.8904, date: "2025-12-02", address: "Birmingham, UK"},
        {id: 8, title: "Illegal Tree Felling", description: "Trees cut near residential area", lat: 53.4808, lng: -2.2426, date: "2025-12-03", address: "Manchester, UK"}
    ];

    //Map report IDs to markers
    const markerMap = {};
    //stores all markers for clustering
    let allMarkers = [];

    //display report details when marker is clicked
    const infoWindow = new google.maps.InfoWindow();

    //Add markers to the map + Add sidebar items
    mockReports.forEach((report, index) => {
        //use default red marker
        const marker = new google.maps.Marker({
            position: { lat: report.lat, lng: report.lng },
            map: map,
            title: report.title
        });

        //// Add marker to the array for clustering
        allMarkers.push(marker); 

        marker.addListener("click", () => {
            infoWindow.setContent(`
                <div style="padding:10px; max-width:200px;">
                    <h3 style="color:#009092; margin:0 0 5px 0;">${report.title}</h3>
                    <p style="margin:2px 0;">${report.description}</p>
                    <p style="margin:2px 0;">Date: ${report.date}</p>
                    <p style="margin:2px 0;">Location: ${report.address}</p>
                </div>
            `);
            infoWindow.open(map, marker);
            map.setCenter(marker.getPosition());
            map.setZoom(16);
        });

        //Add marker to markerMap
        markerMap[report.id] = marker;

        // Create sidebar list item 
        const li = document.createElement("li");
        li.style.cursor = "pointer";
        li.style.padding = "10px 0";
        li.style.borderBottom = "1px solid #ccc";

        //Click sidebar item → zoom to marker and open popup
        li.addEventListener("click", () => {
            map.setCenter(marker.getPosition());
            map.setZoom(12);
            infoWindow.open(map, marker);
        });
        
        //Add report details to the sidebar list item
        li.innerHTML = `
            <p style="margin: 0; font-weight: bold;">
                ${index + 1}. ${report.address}
            </p>
                <p style="margin: 3px 0; color: #444;">
                ${report.title}
            </p>
            <p style="margin: 1px 0; color: #666; font-size: 13px;">
                Date: ${report.date}
            </p>
        `;
        reportList.appendChild(li);
    });

    // Cluster the markers
    const markerCluster = new markerClusterer.MarkerClusterer({ 
        map: map, 
        markers: allMarkers 
    });

    //Filter functionality
    const filterToggle = document.getElementById("filter-toggle");
    const filterOptions = document.getElementById("filter-options");
    // Toggle filter options visibility
    filterToggle.addEventListener("click", () => {
        filterOptions.style.display = filterOptions.style.display === "block" ? "none" : "block";
    });

    //Adding search bar//
    //Create the search box and connect it to UI so it works 
    const input = document.getElementById("pac-input");
    const searchBox = new google.maps.places.SearchBox(input);
    
    //Bias search box results towards current map viewport
    map.addListener("bounds_changed", () => {
        searchBox.setBounds(map.getBounds());
    });

    let searchMarkers = [];

    // Listen for when a user selects a place from search suggestions
    searchBox.addListener("places_changed", () => {
        const places = searchBox.getPlaces();

        if (places.length == 0) return;

        //CRemove old markers
        searchMarkers.forEach((marker) => marker.setMap(null));
        searchMarkers = [];

        //For each place get location and add a marker
        const bounds = new google.maps.LatLngBounds();
        places.forEach((place) => {
            if (!place.geometry || !place.geometry.location) return;

            if (place.geometry.viewport) {
                bounds.union(place.geometry.viewport);
            } else {
                bounds.extend(place.geometry.location);
            }
        });
        map.fitBounds(bounds);
        map.setZoom(12); //zoom level for when u search a place
    });

    //Sidebar toggle button
    const toggleBtn = document.getElementById("toggle-sidebar");
    const sidebar = document.getElementById("sidebar");
    
    toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    });

    //Filter by report type
    const checkboxes = filterOptions.querySelectorAll("input[type='checkbox']");
    checkboxes.forEach(cb => {
        cb.addEventListener("change", () => {
            const selected = Array.from(checkboxes)
                                .filter(c => c.checked)
                                .map(c => c.value);
            //clear sidebar list
            reportList.innerHTML = "";

            //add only reports matching selected filters
            mockReports.forEach((report, index) => {
                if (selected.length === 0 || selected.includes(report.title)) {
                    const li = document.createElement("li");
                    li.style.cursor = "pointer";
                    li.style.padding = "10px 0";
                    li.style.borderBottom = "1px solid #ccc";
                    li.innerHTML = `
                        <p style="margin: 0; font-weight: bold;">
                            ${index + 1}. ${report.address}
                        </p>
                        <p style="margin: 3px 0; color: #444;">
                            ${report.title}
                        </p>
                        <p style="margin: 1px 0; color: #666; font-size: 13px;">
                            Date: ${report.date}
                        </p>
                    `;
                    // Clicking filtered sidebar item centers map on corresponding marker
                    li.addEventListener("click", () => {
                        map.setCenter(markerMap[report.id].getPosition());
                        map.setZoom(16);
                        infoWindow.open(map, markerMap[report.id]);
                    });
                    reportList.appendChild(li);
                }
            });
        });
    });
}