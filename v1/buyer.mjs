export const buyer={
 'buyer-home':{title:'Buyer home',copy:'Find produce and keep up with your bids.',items:[['Browse the marketplace','Compare available lots by region and price','market'],['Active bids','Review your negotiations','active-bids'],['Trade history','Find completed deals and contacts','history']],primary:['Browse produce','market'],nav:true},
 market:{title:'Find produce',copy:'Browse available lots from growers.',items:[['Search and filters','Find produce by name, region or category','search']],dynamic:'market',nav:true},
 search:{title:'Search and filters',copy:'Refine lots by name, location and available stock.',fields:[['query','Produce or region','text'],['category','Category','choice',['All produce','Fruits','Vegetables']],['minimum','Minimum available kg','number']],primary:['Show results','@search'],secondary:['Clear filters','@clearSearch']},
 'lot-details':{title:'Alphonso mangoes',copy:'Ratnagiri · Lot M01',photo:0,dynamic:'lot',primary:['Place a bid','place-bid'],secondary:['Compare bids','competition']},
 competition:{title:'Competing bids',copy:'See the current rates. Buyer identities remain private.',dynamic:'competition',primary:['Place a bid','place-bid']},
 'place-bid':{title:'Place your bid',copy:'Set a rate and quantity for this lot.',fields:[['quantity','Quantity (kg)','number'],['rate','Your rate (₹/kg)','number']],dynamic:'bidform',primary:['Review bid','@prepareBid']},
 'bid-review':{title:'Review your bid',copy:'Check your terms before sending.',dynamic:'terms',primary:['Send bid','@submitBid'],secondary:['Edit details','place-bid']},
 'active-bids':{title:'Active bids',copy:'Follow replies, competing bids and expiry.',dynamic:'buyerBids',nav:true},
 'bid-detail':{title:'Bid details',copy:'Review the latest terms and responses.',dynamic:'bidDetail'},
 'bid-edit':{title:'Edit bid',copy:'You can update the original bid before a counter quote.',fields:[['quantity','Quantity (kg)','number'],['rate','Your rate (₹/kg)','number']],primary:['Save changes','@editBid']}
};
