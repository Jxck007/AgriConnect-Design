export const grower={
 'grower-home':{title:'Grower home',copy:'Manage your produce and respond to bids.',items:[['Inventory','Manage your available lots','inventory'],['Incoming bids','Compare rates from buyers','incoming'],['Active negotiations','Review offers that are in progress','@negotiations'],['Completed deals','Find previous deals and contacts','history']],primary:['Create listing','listing-create'],nav:true},
 inventory:{title:'Your inventory',copy:'See what is available for buyers.',dynamic:'inventory',primary:['Create listing','listing-create'],nav:true},
 'listing-create':{title:'Create a listing',copy:'Add the produce, available quantity and asking rate.',fields:[['name','Produce name','text'],['region','Growing region','text'],['stock','Available quantity (kg)','number'],['ask','Asking rate (₹/kg)','number']],primary:['Continue','listing-media']},
 'listing-media':{title:'Photo and quality',copy:'Help buyers identify the produce and make an informed bid.',dynamic:'listingMedia',fields:[['notes','Quality notes','text']],primary:['Review listing','@reviewListing']},
 'listing-review':{title:'Review your listing',copy:'Check what buyers will see in the marketplace.',dynamic:'listingDraft',primary:['Publish listing','@publish'],secondary:['Edit listing','listing-create']},
 'listing-detail':{title:'Listing details',copy:'Review asking rate, available stock and bidding activity.',photo:0,dynamic:'growerLot',primary:['View incoming bids','incoming'],secondary:['Update listing','listing-edit']},
 'listing-edit':{title:'Update listing',copy:'Update available quantity, status, asking rate and quality notes.',fields:[['stock','Available quantity (kg)','number'],['status','Listing status','choice',['Open','Closed']],['ask','Asking rate (₹/kg)','number'],['notes','Quality notes','text']],primary:['Save listing','@saveListing']},
 incoming:{title:'Incoming bids',copy:'Compare current bids before responding to a buyer.',dynamic:'growerBids',nav:true},
 'grower-bid':{title:'Review incoming bid',copy:'Check quantity, price and remaining inventory.',dynamic:'growerBid'},
 counter:{title:'Send a counter quote',copy:'Set a new rate for the requested quantity.',fields:[['rate','Counter rate (₹/kg)','number']],dynamic:'counterTerms',primary:['Review counter quote','@prepareCounter']},
 'counter-review':{title:'Review counter quote',copy:'The receiving party can agree or respond with another rate.',dynamic:'counterReview',primary:['Send counter quote','@sendCounter'],secondary:['Change rate','counter']},
};
